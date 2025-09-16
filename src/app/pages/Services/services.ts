import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Services {

  private BaseUrl = 'https://localhost:44343'
  constructor(private http: HttpClient) { }

  GetMethod(EndPoint: string,queryParams?: any):Observable<any> {
    let reqHeader = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': this.BaseUrl,
      'Accept': '*/*',
    })

    let params = new HttpParams();
    if (queryParams) {
    Object.keys(queryParams).forEach(key => {
      params = params.set(key, queryParams[key]);
    });
  }
    return this.http.get<any>(this.BaseUrl + EndPoint, { "headers": reqHeader, "params": params })
  }


  PostMethod(EndPoint: string, ApiData: any) {
     const token = sessionStorage.getItem('token');
    let reqHeader = new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': this.BaseUrl,
      'Accept': '*/*',
      'Authorization': `Bearer ${token}`
    });
    let params = new HttpParams();
    return this.http.post<any>(this.BaseUrl + EndPoint, ApiData, { "headers": reqHeader, "params": params })
  }
  DeleteMethod(EndPoint: string, queryParams?: any): Observable<any> {
  const token = sessionStorage.getItem('token');
  let headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': this.BaseUrl,
    'Accept': '*/*',
    'Authorization': `Bearer ${token}`
  });

  let params = new HttpParams();
  if (queryParams) {
    Object.keys(queryParams).forEach(key => {
      params = params.set(key, queryParams[key]);
    });
  }

  return this.http.delete<any>(this.BaseUrl + EndPoint, {
    headers: headers,
    params: params
  });
}


}

