"""Build the local street atlas from OSM XML map extracts in tmp/osm-map.

Source: https://www.openstreetmap.org/copyright (ODbL 1.0).
The extracts cover 40.210,37.875 to 40.270,37.935 in longitude/latitude.
"""
import json
import sys
import time
import urllib.request
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
if "--download" in sys.argv:
    folder = ROOT / "tmp/osm-map"
    folder.mkdir(parents=True, exist_ok=True)
    for i in range(4):
        for j in range(4):
            west, south = 40.210 + i * .015, 37.875 + j * .015
            bbox = f"{west:.3f},{south:.3f},{west+.015:.3f},{south+.015:.3f}"
            request = urllib.request.Request(
                "https://api.openstreetmap.org/api/0.6/map?bbox=" + bbox,
                headers={"User-Agent": "DiyarbakirTurkuHaritasi/1.0 cultural atlas"},
            )
            with urllib.request.urlopen(request, timeout=45) as response:
                (folder / f"{i}-{j}.xml").write_bytes(response.read())
            time.sleep(1)
if len(list((ROOT / "tmp/osm-map").glob("*.xml"))) != 16:
    raise SystemExit("16 OSM extract files required; use --download to obtain them.")
nodes, ways, relations = {}, {}, {}
for file in sorted((ROOT / "tmp/osm-map").glob("*.xml")):
    for _, element in ET.iterparse(file, events=("end",)):
        if element.tag == "node":
            nodes[element.get("id")] = (
                float(element.get("lon")), float(element.get("lat")),
                {tag.get("k"): tag.get("v") for tag in element.findall("tag")},
            )
        elif element.tag == "way":
            ways[element.get("id")] = (
                [nd.get("ref") for nd in element.findall("nd")],
                {tag.get("k"): tag.get("v") for tag in element.findall("tag")},
            )
        elif element.tag == "relation":
            relations[element.get("id")] = (
                [(m.get("type"), m.get("ref"), m.get("role")) for m in element.findall("member")],
                {tag.get("k"): tag.get("v") for tag in element.findall("tag")},
            )
        else:
            continue
        element.clear()

def simplify(points, tolerance=0.000012):
    if len(points) <= 2:
        return points
    a, b = points[0], points[-1]
    dx, dy = b[0] - a[0], b[1] - a[1]
    length = dx * dx + dy * dy
    largest, index = 0, 0
    for i, p in enumerate(points[1:-1], 1):
        t = max(0, min(1, ((p[0]-a[0])*dx + (p[1]-a[1])*dy) / length)) if length else 0
        d = (p[0]-a[0]-t*dx)**2 + (p[1]-a[1]-t*dy)**2
        if d > largest:
            largest, index = d, i
    if largest <= tolerance * tolerance:
        return [a, b]
    return simplify(points[:index+1], tolerance)[:-1] + simplify(points[index:], tolerance)

def kind(tags):
    if "building" in tags and tags["building"] != "no": return "building"
    if tags.get("natural") == "water" or tags.get("waterway") == "riverbank": return "water"
    if tags.get("landuse") in ("forest", "grass", "orchard", "farmland", "meadow", "recreation_ground") or tags.get("leisure") in ("park", "garden", "recreation_ground") or tags.get("natural") in ("wood", "scrub", "grassland"): return "green"
    if "waterway" in tags: return "stream"
    if "highway" in tags and tags["highway"] not in ("construction", "proposed", "steps"): return "road"
    if tags.get("railway") == "rail": return "rail"
    return None

features = []
def add_way(wid, refs, tags):
    category = kind(tags)
    if not category: return
    chunks, current = [], []
    for ref in refs:
        if ref in nodes:
            current.append(list(nodes[ref][:2]))
        else:
            if len(current) >= 2: chunks.append(current)
            current = []
    if len(current) >= 2: chunks.append(current)
    closed = len(chunks) == 1 and len(chunks[0]) >= 4 and refs[0] == refs[-1]
    area = closed and category in ("building", "water", "green")
    for points in chunks:
        if area:
            geometry = {"type": "Polygon", "coordinates": [points]}
        else:
            geometry = {"type": "LineString", "coordinates": simplify(points)}
        features.append({"type": "Feature", "properties": {
            "kind": category, "name": tags.get("name", ""),
            "class": tags.get("highway", ""), "osmId": wid,
        }, "geometry": geometry})

def assemble_rings(parts):
    rings = []
    pending = [list(part) for part in parts if len(part) >= 2]
    while pending:
        ring = pending.pop()
        while ring[0] != ring[-1]:
            match = None
            for i, part in enumerate(pending):
                if ring[-1] == part[0]: match = (i, part[1:]); break
                if ring[-1] == part[-1]: match = (i, list(reversed(part[:-1]))); break
                if ring[0] == part[-1]: match = (i, []); ring = part[:-1] + ring; break
                if ring[0] == part[0]: match = (i, []); ring = list(reversed(part[1:])) + ring; break
            if match is None: break
            i, tail = match
            pending.pop(i)
            ring.extend(tail)
        if len(ring) >= 4 and ring[0] == ring[-1] and all(ref in nodes for ref in ring):
            rings.append([list(nodes[ref][:2]) for ref in ring])
    return rings

def contains(ring, point):
    x, y = point
    inside = False
    for a, b in zip(ring, ring[1:]):
        if (a[1] > y) != (b[1] > y) and x < (b[0]-a[0]) * (y-a[1]) / (b[1]-a[1]) + a[0]:
            inside = not inside
    return inside

relation_ways = set()
for rid, (members, tags) in relations.items():
    category = kind(tags)
    if tags.get("type") != "multipolygon" or category not in ("water", "green", "building"): continue
    outer, inner = [], []
    for typ, ref, role in members:
        if typ == "way" and ref in ways:
            (inner if role == "inner" else outer).append(ways[ref][0])
    shells, holes = assemble_rings(outer), assemble_rings(inner)
    for shell in shells:
        rings = [shell] + [hole for hole in holes if contains(shell, hole[0])]
        features.append({"type": "Feature", "properties": {
            "kind": category, "name": tags.get("name", ""), "class": "", "osmId": "relation/" + rid,
        }, "geometry": {"type": "Polygon", "coordinates": rings}})
    if shells:
        relation_ways.update(ref for typ, ref, _ in members if typ == "way")
for wid, (refs, tags) in ways.items():
    if wid not in relation_ways:
        add_way(wid, refs, tags)
for nid, (lon, lat, tags) in nodes.items():
    if tags.get("place") in ("suburb", "neighbourhood", "town", "village") and tags.get("name"):
        features.append({"type": "Feature", "properties": {"kind": "label", "name": tags["name"]},
                         "geometry": {"type": "Point", "coordinates": [lon, lat]}})

out = ROOT / "public/data/street-atlas"
out.mkdir(parents=True, exist_ok=True)
groups = {(i, j): [] for i in range(4) for j in range(4)}
def center(geometry):
    coords = geometry["coordinates"]
    if geometry["type"] == "Polygon": coords = coords[0]
    if geometry["type"] == "Point": return coords
    return [sum(p[0] for p in coords)/len(coords), sum(p[1] for p in coords)/len(coords)]
for feature in features:
    lon, lat = center(feature["geometry"])
    i = max(0, min(3, int((lon - 40.210) / .015)))
    j = max(0, min(3, int((lat - 37.875) / .015)))
    groups[i, j].append(feature)
for (i, j), items in groups.items():
    (out / f"{i}-{j}.json").write_text(json.dumps(
        {"type": "FeatureCollection", "features": items}, ensure_ascii=False, separators=(",", ":")
    ), encoding="utf-8")
print(f"{len(features)} features in {len(groups)} chunks")
