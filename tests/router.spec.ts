import { describe, expect, it } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import App from "../src/App.vue";
import { routes } from "../src/router";

function makeRouter() {
    return createRouter({ history: createMemoryHistory(), routes });
}

describe("router", () => {
    it.each([
        ["/", "landing", {}],
        ["/gallery", "gallery", {}],
        ["/new", "kind-picker", {}],
        ["/edit/abc-123", "editor", { cardId: "abc-123" }],
        ["/showcase/abc-123", "showcase", { cardId: "abc-123" }],
    ])("resolves %s to the %s page", (path, name, params) => {
        const route = makeRouter().resolve(path);
        expect(route.name).toBe(name);
        expect(route.params).toEqual(params);
    });

    it("sends an unknown path to the Landing page", async () => {
        const router = makeRouter();
        await router.push("/no-such-page");
        expect(router.currentRoute.value.name).toBe("landing");
    });

    it.each([
        ["/", ".landing-page"],
        ["/gallery", ".gallery-page"],
        ["/new", ".kind-picker-page"],
        ["/edit/abc-123", ".editor-page"],
        ["/showcase/abc-123", ".showcase-page"],
    ])("renders %s as %s", async (path, selector) => {
        const router = makeRouter();
        await router.push(path);
        const wrapper = mount(App, { global: { plugins: [router] } });
        await flushPromises();
        expect(wrapper.find(selector).exists()).toBe(true);
    });
});
