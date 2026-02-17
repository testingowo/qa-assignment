import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanetComponent } from './planet.component';

describe('Planet card testcases', () => {
  let component: PlanetComponent;
  let fixture: ComponentFixture<PlanetComponent>;
  let compiled: HTMLElement;

  const mockPlanet = {
    name: 'Tatooine',
    population: '200000',
    climate: 'arid',
    gravity: '1 standard',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanetComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanetComponent);
    component = fixture.componentInstance;
    component.planet = mockPlanet;
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should show the correct planet name', () => {
    const subtitle = compiled.querySelector('.card-subtitle');
    expect(subtitle?.textContent?.trim()).toBe('Tatooine');
  });

  it('should show the correct planet population', () => {
    const rows = compiled.querySelectorAll('.row');
    const populationRow = rows[0];
    expect(populationRow.textContent).toContain('Population:');
    expect(populationRow.textContent).toContain('200000');
  });

  it('should show the correct planet climate', () => {
    const rows = compiled.querySelectorAll('.row');
    const climateRow = rows[1];
    expect(climateRow.textContent).toContain('Climate:');
    expect(climateRow.textContent).toContain('arid');
  });

  it('should show the correct planet gravity', () => {
    const rows = compiled.querySelectorAll('.row');
    const gravityRow = rows[2];
    expect(gravityRow.textContent).toContain('Gravity:');
    expect(gravityRow.textContent).toContain('1 standard');
  });
});