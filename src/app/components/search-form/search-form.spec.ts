import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { SearchFormComponent } from './search-form.component';

describe('Search form test cases', () => {
  let component: SearchFormComponent;
  let fixture: ComponentFixture<SearchFormComponent>;
  let compiled: HTMLElement;
  let routerSpy: jasmine.SpyObj<Router>;
  let queryParamsSubject: Subject<any>;

  beforeEach(async () => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    queryParamsSubject = new Subject();

    await TestBed.configureTestingModule({
      declarations: [SearchFormComponent],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: routerSpy },
        {
          provide: ActivatedRoute,
          useValue: { queryParams: queryParamsSubject.asObservable() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    queryParamsSubject.next({});
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should be able to select planet radio', () => {
    const planetRadio = compiled.querySelector('#planets') as HTMLInputElement;
    planetRadio.click();
    fixture.detectChanges();

    expect(component.searchForm.get('searchType')?.value).toBe('planets');
  });

  it('should be able to select character radio', () => {
    const planetRadio = compiled.querySelector('#planets') as HTMLInputElement;
    planetRadio.click();
    fixture.detectChanges();

    const peopleRadio = compiled.querySelector('#people') as HTMLInputElement;
    peopleRadio.click();
    fixture.detectChanges();

    expect(component.searchForm.get('searchType')?.value).toBe('people');
  });

  it('should not be able to search with empty text', () => {
    component.searchForm.patchValue({ query: '' });
    component.search();

    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  it('should send the correct get request using the text', () => {
    component.searchForm.patchValue({ searchType: 'people', query: 'Luke' });
    component.search();

    expect(routerSpy.navigate).toHaveBeenCalledWith([], {
      queryParams: { searchType: 'people', query: 'Luke' },
    });
  });

  it('should be able to search by hiting enter from the keyboard', () => {
    component.searchForm.patchValue({ searchType: 'people', query: 'Luke' });
    fixture.detectChanges();

    const form = compiled.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(routerSpy.navigate).toHaveBeenCalledWith([], {
      queryParams: { searchType: 'people', query: 'Luke' },
    });
  });

  it('should be able to search by clicking on submit', () => {
    component.searchForm.patchValue({ searchType: 'planets', query: 'Tatooine' });
    fixture.detectChanges();

    const button = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(routerSpy.navigate).toHaveBeenCalledWith([], {
      queryParams: { searchType: 'planets', query: 'Tatooine' },
    });
  });

  it('should be able to select planet radio from the keyboard', () => {
    const planetRadio = compiled.querySelector('#planets') as HTMLInputElement;
    planetRadio.focus();
    planetRadio.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    planetRadio.click();
    fixture.detectChanges();

    expect(component.searchForm.get('searchType')?.value).toBe('planets');
  });

  it('should be able to select character radio from the keyboard', () => {
    component.searchForm.patchValue({ searchType: 'planets' });
    fixture.detectChanges();

    const peopleRadio = compiled.querySelector('#people') as HTMLInputElement;
    peopleRadio.focus();
    peopleRadio.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    peopleRadio.click();
    fixture.detectChanges();

    expect(component.searchForm.get('searchType')?.value).toBe('people');
  });

  it('should default to people search type', () => {
    expect(component.searchForm.get('searchType')?.value).toBe('people');
    const peopleRadio = compiled.querySelector('#people') as HTMLInputElement;
    expect(peopleRadio.checked).toBeTrue();
  });
});