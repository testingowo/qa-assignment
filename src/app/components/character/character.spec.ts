import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CharacterComponent } from './character.component';

describe('Character card testcases', () => {
  let component: CharacterComponent;
  let fixture: ComponentFixture<CharacterComponent>;
  let compiled: HTMLElement;

  const mockCharacter = {
    name: 'Luke Skywalker',
    gender: 'male',
    birth_year: '19BBY',
    eye_color: 'blue',
    skin_color: 'fair',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CharacterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterComponent);
    component = fixture.componentInstance;
    component.character = mockCharacter;
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should show the correct character name', () => {
    const subtitle = compiled.querySelector('.card-subtitle');
    expect(subtitle?.textContent?.trim()).toBe('Luke Skywalker');
  });

  it('should show the correct character gender', () => {
    const rows = compiled.querySelectorAll('.row');
    const genderRow = rows[0];
    expect(genderRow.textContent).toContain('Gender:');
    expect(genderRow.textContent).toContain('male');
  });

  it('should show the correct character birth year', () => {
    const rows = compiled.querySelectorAll('.row');
    const birthYearRow = rows[1];
    expect(birthYearRow.textContent).toContain('Birth year:');
    expect(birthYearRow.textContent).toContain('19BBY');
  });

  it('should show the correct character eye color', () => {
    const rows = compiled.querySelectorAll('.row');
    const eyeColorRow = rows[2];
    expect(eyeColorRow.textContent).toContain('Eye color:');
    expect(eyeColorRow.textContent).toContain('blue');
  });

  it('should show the correct character skin color', () => {
    const rows = compiled.querySelectorAll('.row');
    const skinColorRow = rows[3];
    expect(skinColorRow.textContent).toContain('Skin color:');
    expect(skinColorRow.textContent).toContain('fair');
  });
});