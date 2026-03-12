import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { TeamMember } from 'src/app/interfaces/members-team.interface';
import { ValuesFesja } from 'src/app/interfaces/values-fesja.interface';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit {

  teamMembers: TeamMember[] = [];
  valuesFesja: ValuesFesja[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<TeamMember[]>('assets/json/team-members.json')
      .subscribe(data => this.teamMembers = data);

    this.http.get<ValuesFesja[]>('assets/json/values-fesja.json')
      .subscribe(data => this.valuesFesja = data);
  }

}
