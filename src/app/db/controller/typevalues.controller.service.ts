import { Injectable } from "@angular/core";
import { IndexedDBAngular } from "indexeddb-angular";
import { DbService } from "../indexeddb.service";


@Injectable()
export class TypeValuesControllerService {
    db: IndexedDBAngular;
    public allTypevalues: Array<any> = [];
    public typevaluesForFilter: Array<any> = [];

    constructor(
        indexedDb: DbService,
    ) {
        this.db = indexedDb.db;
    }

    typeValuesFilter(name: string): any {
        let typeValues = JSON.parse(localStorage.getItem("typeValues"));
        let typesFilter: any[] = typeValues.filter(type => type.name == name);
        return typesFilter[0].typeValues.sort((a, b) => a.order - b.order);
    }

}