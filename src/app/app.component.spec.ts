import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Subject, of } from 'rxjs';
import { AppComponent } from './app.component';
import { ApiService } from './services/api.service';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let apiServiceSpy: jasmine.SpyObj<ApiService>;
  let queryParamsSubject: Subject<any>;

  const mockCharacterResponse = {
    message: 'ok',
    result: [
      {
        uid: '10',
        properties: {
          name: 'Obi-Wan Kenobi',
          gender: 'male',
          birth_year: '57BBY',
          eye_color: 'blue-gray',
          skin_color: 'fair',
        },
      },
    ],
  };

  const mockEmptyResponse = {
    message: 'ok',
    result: [],
  };

  beforeEach(async () => {
    apiServiceSpy = jasmine.createSpyObj('ApiService', ['search']);
    queryParamsSubject = new Subject();

    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [
        { provide: ApiService, useValue: apiServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: { queryParams: queryParamsSubject.asObservable() },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('isNotFound', () => {
    it('should return true when result array is empty and not loading', () => {
      expect(component.isNotFound([], false)).toBeTrue();
    });

    it('should return false when result array has items', () => {
      expect(component.isNotFound([{ name: 'Luke' }], false)).toBeFalse();
    });

    it('should return false when still loading', () => {
      expect(component.isNotFound([], true)).toBeFalse();
    });

    it('should return false when searchResult is undefined (initial state)', () => {
      expect(component.isNotFound(undefined, false)).toBeFalsy();
    });

    it('should return false when searchResult is null', () => {
      expect(component.isNotFound(null, false)).toBeFalsy();
    });
  });

  describe('search via query params', () => {
    it('should call API when searchType and query params are present', () => {
      apiServiceSpy.search.and.returnValue(of(mockCharacterResponse));

      queryParamsSubject.next({ searchType: 'people', query: 'Obi' });
      fixture.detectChanges();

      expect(apiServiceSpy.search).toHaveBeenCalledWith('people', 'Obi');
      expect(component.searchResult).toEqual(mockCharacterResponse.result);
      expect(component.searchType).toBe('people');
      expect(component.isLoading).toBeFalse();
    });

    it('should not call API when query param is missing', () => {
      queryParamsSubject.next({ searchType: 'people' });
      fixture.detectChanges();

      expect(apiServiceSpy.search).not.toHaveBeenCalled();
    });

    it('should not call API when searchType param is missing', () => {
      queryParamsSubject.next({ query: 'Luke' });
      fixture.detectChanges();

      expect(apiServiceSpy.search).not.toHaveBeenCalled();
    });

    it('should set isLoading to true while request is pending', () => {
      const responseSubject = new Subject<any>();
      apiServiceSpy.search.and.returnValue(responseSubject.asObservable());

      queryParamsSubject.next({ searchType: 'people', query: 'Obi' });
      fixture.detectChanges();

      expect(component.isLoading).toBeTrue();

      responseSubject.next(mockCharacterResponse);
      fixture.detectChanges();

      expect(component.isLoading).toBeFalse();
    });

    it('should clear results when query params are removed', () => {
      apiServiceSpy.search.and.returnValue(of(mockCharacterResponse));
      queryParamsSubject.next({ searchType: 'people', query: 'Obi' });
      fixture.detectChanges();
      expect(component.searchResult).toBeTruthy();

      queryParamsSubject.next({});
      fixture.detectChanges();

      expect(component.searchResult).toBeUndefined();
      expect(component.isLoading).toBeFalse();
    });

    it('should handle empty results from API (not found)', () => {
      apiServiceSpy.search.and.returnValue(of(mockEmptyResponse));

      queryParamsSubject.next({ searchType: 'people', query: 'InvalidXYZ' });
      fixture.detectChanges();

      expect(component.searchResult).toEqual([]);
      expect(component.isNotFound(component.searchResult, component.isLoading)).toBeTrue();
    });
  });
});