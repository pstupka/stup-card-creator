import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import App from "../src/App.vue";

describe("App", () => {
    it("mounts and renders the main landmark", () => {
        const wrapper = mount(App);
        expect(wrapper.find("main").exists()).toBe(true);
    });
});
