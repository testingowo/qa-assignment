import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService],
    });

    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should send GET request to correct people URL with name param', () => {
    service.search('people', 'Luke').subscribe();

    const req = httpMock.expectOne('https://swapi.tech/api/people/?name=Luke');
    expect(req.request.method).toBe('GET');
    req.flush({ result: [] });
  });

  it('should send GET request to correct planets URL with name param', () => {
    service.search('planets', 'Tatooine').subscribe();

    const req = httpMock.expectOne('https://swapi.tech/api/planets/?name=Tatooine');
    expect(req.request.method).toBe('GET');
    req.flush({ result: [] });
  });

  it('should return the API response', () => {
    const mockResponse = {
      message: 'ok',
      result: [{ uid: '1', properties: { name: 'Luke Skywalker' } }],
    };

    service.search('people', 'Luke').subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://swapi.tech/api/people/?name=Luke');
    req.flush(mockResponse);
  });

  it('should encode special characters in query', () => {
    service.search('people', 'Obi-Wan Kenobi').subscribe();

    const req = httpMock.expectOne(
      'https://swapi.tech/api/people/?name=Obi-Wan%20Kenobi'
    );
    expect(req.request.method).toBe('GET');
    req.flush({ result: [] });
  });
});