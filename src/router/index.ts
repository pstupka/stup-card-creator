import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import LandingPage from "../pages/LandingPage.vue";

export const routes: RouteRecordRaw[] = [
    { path: "/", name: "landing", component: LandingPage },
    { path: "/gallery", name: "gallery", component: () => import("../pages/GalleryPage.vue") },
    { path: "/new", name: "kind-picker", component: () => import("../pages/KindPickerPage.vue") },
    {
        path: "/edit/:cardId",
        name: "editor",
        component: () => import("../pages/EditorPage.vue"),
        props: true,
    },
    {
        path: "/showcase/:cardId",
        name: "showcase",
        component: () => import("../pages/ShowcasePage.vue"),
        props: true,
    },
    { path: "/:pathMatch(.*)*", redirect: "/" },
];

export const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});
