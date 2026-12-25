// Maxar Open Data, Turkey and Syria Earthquake 2023. These are the
// 18 June 2022 pre-event scenes covering central Diyarbakır, from the
// OpenAerialMap STAC maxar-opendata collection. No API key is required.
const sceneIds = [
  '37-120020232113', '37-120020232112', '37-120020232111',
  '37-120020232110', '37-120020232103', '37-120020232102',
  '37-120020232101', '37-120020232100', '37-120020230333',
  '37-120020230332', '37-120020230323', '37-120020230322',
].map((id) => `${id}-1040010077137900`).join(',');

export const cityDetailBounds: [number, number][] = [[37.8561, 40.1469], [37.9805, 40.3105]];
export const cityDetailTiles =
  `https://tiles.imagery.hotosm.org/raster/collections/maxar-opendata/tiles/WebMercatorQuad/{z}/{x}/{y}.png?ids=${sceneIds}&assets=visual&nodata=0`;
export const cityDetailAttribution =
  'Imagery © <a href="https://vantor.com/company/open-data-program/">Maxar / Vantor Open Data</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · <a href="https://api.imagery.hotosm.org/stac/collections/maxar-opendata">OpenAerialMap</a>';
