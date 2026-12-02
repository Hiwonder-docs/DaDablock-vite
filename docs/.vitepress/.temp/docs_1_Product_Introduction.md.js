import { ssrRenderAttrs, ssrRenderAttr, ssrRenderStyle } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "./plugin-vue_export-helper.1tPrXgE0.js";
const _imports_0 = "/projects/DaDablock/en/ultimate-kit/assets/image.BRAL2wCW.png";
const _imports_1 = "/projects/DaDablock/en/ultimate-kit/assets/image1.C6Am_WMM.png";
const _imports_2 = "/projects/DaDablock/en/ultimate-kit/assets/image2.CDnmIdse.png";
const _imports_3 = "/projects/DaDablock/en/ultimate-kit/assets/image3.DR2Xt-0t.png";
const __pageData = JSON.parse('{"title":"1. Kit Overview","description":"","frontmatter":{},"headers":[],"relativePath":"docs/1_Product_Introduction.md","filePath":"docs/1_Product_Introduction.md"}');
const _sfc_main = { name: "docs/1_Product_Introduction.md" };
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(_attrs)}><h1 id="_1-kit-overview" tabindex="-1">1. Kit Overview <a class="header-anchor" href="#_1-kit-overview" aria-label="Permalink to &quot;1. Kit Overview&quot;">​</a></h1><h2 id="_1-1-product-introduction" tabindex="-1">1.1 Product Introduction <a class="header-anchor" href="#_1-1-product-introduction" aria-label="Permalink to &quot;1.1 Product Introduction&quot;">​</a></h2><p>DaDablock is a versatile building block kit built around ESP32 programming. It includes the ESP32 controller, ESP32 expansion board, line follower sensor, 270° block servo, 360° block motor, and other electronic modules, along with more than 300 structural parts for building a wide range of creative models. The course materials are extensive and include 36 creative builds, covering everything from model assembly to programming for interactive play, combining hands-on making with educational exploration.</p><img loading="lazy" height="2482" width="3310"${ssrRenderAttr("src", _imports_0)} class="inline-icon" style="${ssrRenderStyle({ "width": "600px", "aspect-ratio": "3310 / 2482" })}"><h2 id="_1-2-packing-list" tabindex="-1">1.2 Packing List <a class="header-anchor" href="#_1-2-packing-list" aria-label="Permalink to &quot;1.2 Packing List&quot;">​</a></h2><img loading="lazy" height="2510" width="3417"${ssrRenderAttr("src", _imports_1)} class="inline-icon" style="${ssrRenderStyle({ "width": "600px", "aspect-ratio": "3417 / 2510" })}"><img loading="lazy" height="2510" width="3417"${ssrRenderAttr("src", _imports_2)} class="inline-icon" style="${ssrRenderStyle({ "width": "600px", "aspect-ratio": "3417 / 2510" })}"><img loading="lazy" height="2510" width="3417"${ssrRenderAttr("src", _imports_3)} class="inline-icon" style="${ssrRenderStyle({ "width": "600px", "aspect-ratio": "3417 / 2510" })}"><h2 id="_1-3-disclaimer" tabindex="-1">1.3 Disclaimer <a class="header-anchor" href="#_1-3-disclaimer" aria-label="Permalink to &quot;1.3 Disclaimer&quot;">​</a></h2><ul><li>The products described in this manual, including hardware and software, are provided on an &quot;<strong>as-is</strong>&quot; basis. Every effort has been made to ensure the accuracy of the content at the time of writing, but the manual may still contain errors or omissions. The material is reviewed regularly, and recommendations for improvement are welcome.</li><li>Product content may change as product versions are updated. For the latest product information, contact customer service before placing an order.</li><li>Unless Hiwonder explicitly states that the product is intended for a specific use, no liability is assumed for losses caused by malfunction or damage when the product is used under extreme conditions.</li></ul></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("docs/1_Product_Introduction.md");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _1_Product_Introduction = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  __pageData,
  _1_Product_Introduction as default
};
