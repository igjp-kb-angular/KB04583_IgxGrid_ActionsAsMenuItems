import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'igx-grid-actions-as-menu-items';
  // data = [
  //   { ID: 'ALFKI', ContactName: 'Maria Anders', IsActive: true },
  //   { ID: 'ANATR', ContactName: 'Ana Trujillo', IsActive: false },
  //   { ID: 'ANTON', ContactName: 'Antonio Moreno', IsActive: true }
  // ];
  data = [];
  ngOnInit(): void {
    for (let i = 0; i < 10; i++) {
      this.data.push({
        ID: i.toString(),
        ContactName: `Name ${i}`,
        IsActive: true
      });
    }
  }
}
