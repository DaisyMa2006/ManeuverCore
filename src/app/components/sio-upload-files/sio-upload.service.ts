import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SioUploadService {

  constructor(  private http: HttpClient) { }

   //Elimina un listado de archivos por sus nombres
   removeFiles(files: any): Promise<any> {
    let result = this.http
      .post(`files/RemoveFilesConsignmentsByName`, files)
      .toPromise()
      .catch(this.handleError);
    return result;
  }

  private handleError(error: any): Promise<any> {
    return Promise.reject(error.message || error);
  }
}
