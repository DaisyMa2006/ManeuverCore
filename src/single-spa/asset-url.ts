// In single-spa, the assets need to be loaded from a dynamic location,
// instead of hard coded to `/assets`. We use webpack public path for this.
// See https://webpack.js.org/guides/public-path/#root

export function assetUrl(url: string): string {
  // @ts-ignore
  let publicPath = __webpack_public_path__;
  const publicPathSuffix = publicPath.endsWith('/') ? '' : '/';
  const urlPrefix = url.startsWith('/') ? '' : '/';

  if(publicPath.indexOf("https://appf-sio-maneuver-core-cal-01.azurewebsites.net/") === 0){
    publicPath = "https://sio-cal-a9dcf8b8gqa4aueh.a02.azurefd.net/maneuverCore/"
  }else if(publicPath.indexOf("https://appf-sio-maneuver-core-prd-01.azurewebsites.net/") === 0){
    publicPath = "https://sio-prd-e6c4f3ecb9cfcrb5.a02.azurefd.net/maneuverCore/"
  }else if(publicPath.indexOf("https://appf-sio-maneuver-core-prb-01.azurewebsites.net/") === 0){
    publicPath = "https://sio-prb-fecbd6h4g3hkercw.z01.azurefd.net/maneuverCore/"
  }

  return `${publicPath}${publicPathSuffix}assets${urlPrefix}${url}`;
}
