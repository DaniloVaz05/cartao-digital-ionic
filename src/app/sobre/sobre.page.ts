import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: false,
})
export class SobrePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  voltarHome() {
    this.router.navigate(['/home']);
  }

}
