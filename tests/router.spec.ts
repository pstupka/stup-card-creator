import { describe, expect, it } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createPinia } from "pinia";
import { createMemoryHistory, createRouter } from "vue-router";
import App from "@/App.vue";
import { routes } from "@/router";

function makeRouter() {
    return createRouter({ history: createMemoryHistory(), routes });
}

const pages = [
    { path: "/", name: "landing", params: {}, selector: ".landing-page" },
    { path: "/gallery", name: "gallery", params: {}, selector: ".gallery-page" },
    { path: "/new", name: "kind-picker", params: {}, selector: ".kind-picker-page" },
    {
        path: "/edit/abc-123",
        name: "editor",
        params: { cardId: "abc-123" },
        selector: ".editor-page",
    },
    {
        path: "/showcase/abc-123",
        name: "showcase",
        params: { cardId: "abc-123" },
        selector: ".showcase-page",
    },
];

describe("router", () => {
    it.each(pages)("resolves $path to the $name page", ({ path, name, params }) => {
        const route = makeRouter().resolve(path);
        expect(route.name).toBe(name);
        expect(route.params).toEqual(params);
    });

    it.each(pages)("renders $path as $selector", async ({ path, selector }) => {
        const router = makeRouter();
        await router.push(path);
        const wrapper = mount(App, { global: { plugins: [createPinia(), router] } });
        await flushPromises();
        expect(wrapper.find(selector).exists()).toBe(true);
    });

    it.each(["/no-such-page", "/edit", "/edit/", "/showcase/a/b"])(
        "redirects unknown path %s to /",
        async (path) => {
            const router = makeRouter();
            await router.push(path);
            expect(router.currentRoute.value.fullPath).toBe("/");
        },
    );
});
