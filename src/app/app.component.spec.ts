import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

/*esta es una prueba de unidad para el componente principal de la aplicación Angular
  se asegura de que el componente se cree correctamente y tenga el título esperado
  también verifica que el título se muestre en la plantilla del componente
  es una buena práctica para garantizar que el componente funcione como se espera*/
describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    declarations: [AppComponent]
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'chess-game'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('chess-game');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.content span')?.textContent).toContain('chess-game app is running!');
  });
});
