import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { RouterMock } from '@utils/mocks/servicesMock/routeMock';
import { RouteService } from './route.service';


describe('RouteService', () => {
    let service: RouteService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [
                RouterTestingModule
            ],
            providers: [
                { provide: Router, useClass: RouterMock }
            ]
        });

        service = TestBed.inject(RouteService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });


});

