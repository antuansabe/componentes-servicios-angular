import { WebsiteModule } from '../website/website.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagesDetailComponent } from './pages-detail.component';

describe('PagesDetailComponent', () => {
  let component: PagesDetailComponent;
  let fixture: ComponentFixture<PagesDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebsiteModule],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PagesDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
