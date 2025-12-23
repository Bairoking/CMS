import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingArticlesComponent } from './pending-articles.component';

describe('PendingArticles', () => {
  let component: PendingArticlesComponent;
  let fixture: ComponentFixture<PendingArticlesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendingArticlesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingArticlesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
