import {DefaultUrlSerializer, UrlTree} from "@angular/router";


export class TrailingSlashUrlSerializer extends DefaultUrlSerializer {
  override parse(url:String): UrlTree {
    const match = url.match(/^([^?#]*)(.*)$/)!;
    let path = match[1]
    if (path.length > 1) path = path.replace(/\/+$/,'');
    return super.parse(path + match[2])

    //const [path, rest = ''] = url.split(/(?=[?#])/, 2) as [string, string?];
//const cleaned = path.length > 1 ? path.replace(/\/+$/, '') : path;

  }

  override serialize(tree: UrlTree): string {
    const url = super.serialize(tree);
    const m = url.match(/^([^?#]*)(.*)$/)!;
    const path = m[1].endsWith('/') ?m[1]:m[1]+'/';
    return path + m[2];
  }
}
