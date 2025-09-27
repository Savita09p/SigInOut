import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { MasterService } from '../service/master.service';

export const authGuard: CanActivateFn = (route, state) => {
  let router = inject(Router);
  let service = inject(MasterService)
  // if(route.url.length > 0){
  //   let menu = route.url[0].path;
  // // console.log(menu)
  // if(menu=== 'about'){
  //   alert('You Donot have access');
  //   // router.navigate(['about'])
  //   router.navigateByUrl('/customer')
  //   return false
  // }else{
  //   return true
  // }
  // }else{
  //   return true;
  // }
  
  // return false;

  if(service.isLoggedIn()){
    return true;
  }else{
    alert('Unauthorized access')
    router.navigateByUrl('/logIn');
    return false;
  }
};
