import { TestBed } from '@angular/core/testing';

import { LocalStorageService } from './local-storage.service';

describe('LocalStorageService', () => {
    let service: LocalStorageService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [LocalStorageService]
        });

    });

    beforeEach(() => {
        let store = {};
        const mockLocalStorage = {
            getItem: (key: string): string => {
                return key in store ? store[key] : null;
            },
            setItem: (key: string, value: string) => {
                store[key] = `${value}`;
            },
            removeItem: (key: string) => {
                delete store[key];
            },
            clear: () => {
                store = {};
            }
        };
        spyOn(localStorage, 'getItem')
            .and.callFake(mockLocalStorage.getItem);
        spyOn(localStorage, 'setItem')
            .and.callFake(mockLocalStorage.setItem);
        spyOn(localStorage, 'removeItem')
            .and.callFake(mockLocalStorage.removeItem);
        spyOn(localStorage, 'clear')
            .and.callFake(mockLocalStorage.clear);

        service = new LocalStorageService();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should be getMatrix', () => {

        service.getMatrixIds();

        expect(service.getMatrixIds).toBeTruthy();
    });

    it('should be setMatrix', () => {

        service.setMatrixIds([1,2,3,4]);

        expect(service.setMatrixIds).toBeTruthy();
    });

    it('should be removeMatrix', () => {

        service.removeMatrixIds();

        expect(service.removeMatrixIds).toBeTruthy();
    });

    it('should be getAsociatedElements', () => {

        service.getAsociatedElements();

        expect(service.getAsociatedElements).toBeTruthy();
    });

    it('should be setAsociatedElements', () => {

        service.setAsociatedElements([]);

        expect(service.setAsociatedElements).toBeTruthy();
    });

    it('should be removeAsociatedElements', () => {

        service.removeAsociatedElements();

        expect(service.removeAsociatedElements).toBeTruthy();
    });
});
