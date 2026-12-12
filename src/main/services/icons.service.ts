export default class IconsService {
  private pinkSquare =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAALElEQVR4AeyTsQkAAAzCxG/7X/+z9AYHFwVXh2CoWTklzHQAKIMyeI3yPzgAAAD//+DsID4AAAAGSURBVAMA3l0x0SME/dcAAAAASUVORK5CYII=";

  // https://stackoverflow.com/questions/6018611/smallest-data-uri-image-possible-for-a-transparent-image/13139830#13139830
  private smallestValidDataUrl =
    "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

  getSmallIcon(fullPath: string) {
    return this.pinkSquare;
  }

  getLargeIcon(fullPath: string) {
    return this.pinkSquare;
  }
}
