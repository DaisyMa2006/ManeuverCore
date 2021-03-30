import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MenuComponent } from './menu.component';
import { AssetUrlPipe } from 'src/app/asset-url.pipe';
import { By } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AuthenticationService } from 'src/app/auth/authentication.service';

describe('MenuComponent', () => {
  let component: MenuComponent;
  let fixture: ComponentFixture<MenuComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [
         MenuComponent, 
         AssetUrlPipe
        ],
      imports:[
        RouterModule.forRoot([])
      ],
      providers:[
        AuthenticationService,
        RouterTestingModule
      ]

    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('test of cards', () => {    
    it('should card-header', () => {
      let length = fixture.debugElement.queryAllNodes(By.css('.card-body')).length
      expect(length).toEqual(10);
    });
  })
  it('HU47177 - should exist Eventos y maniobras on items', () => {
    let titles = fixture.debugElement.queryAll(By.css('.text-dash span'));
    const eventItem = titles.find(p => p.nativeNode.outerText == 'Eventos y maniobras');
    expect(eventItem).not.toBeUndefined();
  });
});

