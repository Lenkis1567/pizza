import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable()
export class AuthService {

  constructor() { }

  // public isLoggedSubject: Subject<boolean> = new Subject;

  public isLogged$: Subject<boolean> = new Subject;
  private isLogged = false;

  // public isLogged = false; //for simple changing buttons

  login() {
    this.isLogged = true; //here can be local storage
    // this.isLoggedSubject.next(this.isLogged)
        this.isLogged$.next(this.isLogged)
  }

  logOut() {
    this.isLogged =false;
      // this.isLoggedSubject.next(this.isLogged)
        this.isLogged$.next(this.isLogged)
  }

  isLoggedIn():boolean {
    return this.isLogged 
  }

  getToken() {
    return 'test'
  }
}
