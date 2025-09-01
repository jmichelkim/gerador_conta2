import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlterarContaComponent } from './alterar-conta.component';

describe('AlterarContaComponent', () => {
  let component: AlterarContaComponent;
  let fixture: ComponentFixture<AlterarContaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlterarContaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AlterarContaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
