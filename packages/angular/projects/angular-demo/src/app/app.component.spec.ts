import { TestBed } from '@angular/core/testing';
import { DayPickerComponentModule } from '@serhatkaya/daypicker-angular';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayPickerComponentModule],
      declarations: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('displays the selected date', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    element.querySelector('sk-daypicker')!.dispatchEvent(new CustomEvent('selected', { detail: { day: 7 } }));
    fixture.detectChanges();
    expect(fixture.componentInstance.day).toBe(7);
    expect(element.querySelector('output')?.textContent).toBe(fixture.componentInstance.date);
  });
});
