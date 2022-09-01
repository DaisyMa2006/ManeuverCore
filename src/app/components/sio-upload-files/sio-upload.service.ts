import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SioUploadService {

  constructor(  private http: HttpClient) { }

   //Elimina un listado de archivos por sus nombres
   removeFiles(files: any): Promise<any> {
    return this.http
      .post(`files/RemoveFilesByName`, files)
      .toPromise()
      .catch(this.handleError);
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}
