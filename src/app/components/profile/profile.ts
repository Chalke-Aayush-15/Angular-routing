import { Component } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [RouterOutlet],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  obj:any;

  constructor( private activateRoute: ActivatedRoute)
  {

  }

  ngOnInit()
  {
    this.activateRoute.queryParams.subscribe({
      next: (value) => {
        console.log(value);
        this.obj=value;
      }
    });
  }

}
