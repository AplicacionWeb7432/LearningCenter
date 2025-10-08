import {createRouter, createWebHistory} from "vue-router";
import Home from "./shared/presentations/views/home.vue";
import publishingRoutes from "./publishing/presentation/publishing-router.js";
const about = () => import("./shared/presentations/views/about.vue");
const pageNotFound = () => import("./shared/presentations/views/page-not-found.vue");

const routes = [
    {path: '/home', name:'home', component: Home, meta : {title: 'Home'}},
    {path: '/about', name:'about', component: about, meta : {title: 'About'}},
    {path: '/publishing',      name: 'publishing', children: publishingRoutes },
    {path: '/:pathMath(.*)*', name: 'not-found', component: pageNotFound, meta : {title: 'Not Found'}},
    {path: '/', redirect: '/home'}
];

const router = createRouter(
    {
        history: createWebHistory(import.meta.env.BASE_URL),
        routes: routes,
    }
);

router.beforeEach((to, from, next) => {
    console.log(`Navigation from ${from.name} to ${to.name}`);

    let baseTitle = "ACME Learning Center";
    document.title = `${baseTitle} - ${to.meta['title']}`;
    next();
})

export default router;