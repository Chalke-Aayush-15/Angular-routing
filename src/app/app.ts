import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from "./components/nav-bar/nav-bar";
import { LoginService } from './services/login-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  constructor(private loginService: LoginService)
  {

  }

  toggleLogin()
  {
    this.loginService.toggleLogin();
  }

  isLoggedIn()
  {
    return this.loginService.isAuthenticated();
  }

}
