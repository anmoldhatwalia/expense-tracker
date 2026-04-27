import { AfterViewInit, Component, OnInit } from '@angular/core';
import { AnalyticsService } from 'src/app/core/services/analytics.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables)

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss']
})
export class AnalyticsComponent implements AfterViewInit {
  monthlyData: any[]=[];
  categoryData: any[]=[];
  
  constructor( private service : AnalyticsService){}

  ngAfterViewInit() : void {
    this.loadData();
  }
  loadData(){
    this.service.getMonthly().subscribe((res:any)=>{
      this.monthlyData=res;
      console.log('Monthly:',res);
      if(res && res.length){
        setTimeout(()=>{
          return this.createMonthlyChart();
        },0)
      }
      
    });
    this.service.getCategory().subscribe((res:any)=>{
      this.categoryData=res;
      console.log('Category:',res)
      if(res && res.length){
        setTimeout(()=>{
          return this.createCategoryChart()
        },0)
      }
    });
  }

  createMonthlyChart(){
    const labels = this.monthlyData.map(item => `Month ${item._id}`);
    const data = this.monthlyData.map(item =>item.total);

    new Chart('monthlyChart',{
      type: 'bar',
      data:{
        labels,
        datasets:[{
          label:'Montly Expenses',
          data
        }]
      }
    });
  }

  createCategoryChart(){
    const labels = this.categoryData.map(item =>`Category ${item._id}`);
    const data = this.categoryData.map(item=>item.total );

    new Chart("categoryChart",{
      type: 'pie',
      data:{
        labels,
        datasets:[{
          label:'Category Breakdown',
          data
        }]
      }
    });
  }
}
