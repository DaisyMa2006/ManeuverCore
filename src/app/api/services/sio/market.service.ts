import { Injectable } from "@angular/core";
import { Http, Response } from "@angular/http";
import { MarketModel } from "@models/market.model";

@Injectable({
    providedIn: 'root'
  })
  export class MarketService {

    constructor(private http: Http) { } 

    getAllMarketList(): Promise<any> {
        return this.http
        .get('market')
        .toPromise()
        .then(this.extractData)
        .catch(this.handleError);
    }

    private extractData(res: Response) {
        let body = res.json()
        .map((model: MarketModel) => new MarketModel().deserialize(model));
        return body ||  [];
    } 

    extracDataAny(res:Response){
        let body=res.json();
        return body;
    } 

    private handleError(error: any): Promise<any> {
        return Promise.reject(error.message || error);
    }

}