import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Product } from './components/product/product';
import { Profile } from './components/profile/profile';
import { AddProduct } from './components/add-product/add-product';
import { ProductDetail } from './components/product-detail/product-detail';
import { EditProfile } from './components/edit-profile/edit-profile';
import { Home } from './components/home/home';
import { NotFound } from './components/not-found/not-found';
import { authGuard } from './guards/auth-guard';
import { authChildGuard } from './guards/auth-child-guard';

export const routes: Routes = [
    {path:"", component:Home, title: "Home | project"},
    {path:"dashboard", component:Dashboard, title: "Dashboard | project", canActivate:[authGuard]},
    {path:"products", component:Product, title: "Product | project", children: [
        {path: "add-product", component: AddProduct},
        {path: "product-detail/:id", component: ProductDetail}
    ], canActivateChild: [authChildGuard]},
    {path:"profile", component:Profile, canActivate:[authGuard], title: "Profile | project", children: [
        {path: "edit-profile/1", component: EditProfile}
    ]},
    {path:"**", component: NotFound, title: "Page Not Found ❌"}
];
