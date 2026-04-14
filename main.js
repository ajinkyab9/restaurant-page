/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ../img/milkshake-svgrepo-com.svg */ \"./img/milkshake-svgrepo-com.svg\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Glass+Antiqua&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap);\"]);\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  padding: 0;\n  background-color: #fcf8f8;\n  font-family: \"Roboto\", sans-serif;\n  position: relative;\n  overflow-x: hidden;\n}\n\nbody::before {\n  content: \"\";\n  position: fixed;\n  top: -50px;\n  left: -50px;\n  width: calc(100% + 100px);\n  height: calc(100% + 100px);\n  z-index: -1;\n\n  /* Your SVG Settings */\n  background-image: url(${___CSS_LOADER_URL_REPLACEMENT_0___});\n  background-repeat: repeat;\n  /* background-size: 10vh; */\n  opacity: 0.3;\n\n  /* gausian blur */\n  filter: blur(4px);\n\n  /* Animation */\n  animation:\n    moveX 13s ease-in-out infinite alternate,\n    moveY 17s ease-in-out infinite alternate;\n}\n\n/* Diagonal Animation */\n@keyframes moveX {\n  from {\n    background-position-x: 0px;\n  }\n  to {\n    background-position-x: 150px;\n  }\n}\n\n@keyframes moveY {\n  from {\n    background-position-y: 0px;\n  }\n  to {\n    background-position-y: 200px;\n  }\n}\n\n.logoCont {\n  display: flex;\n  justify-content: flex-start;\n  align-items: center;\n}\n\n.logoCont > img {\n  height: 7.5rem;\n  width: 7.5rem;\n}\n\n.logoCont > p {\n  font-family: \"Glass Antiqua\", cursive;\n  font-size: 3.5rem;\n  color: rgb(127, 138, 147);\n  font-weight: 600;\n}\n\n.navMain {\n  padding: 2.5rem;\n  width: 100vw;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.cta {\n  position: relative;\n  margin: auto;\n  padding: 12px 18px;\n  transition: all 0.2s ease;\n  border: none;\n  background: none;\n  cursor: pointer;\n}\n\n.cta:before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  display: block;\n  border-radius: 50px;\n  background: #d0bfe3;\n  width: 45px;\n  height: 45px;\n  transition: all 0.3s ease;\n}\n\n.cta span {\n  position: relative;\n  font-family: \"Glass Antiqua\", sans-serif;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  color: #234567;\n}\n\n.cta svg {\n  position: relative;\n  top: 0;\n  margin-left: 10px;\n  fill: none;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke: #234567;\n  stroke-width: 2;\n  transform: translateX(-5px);\n  transition: all 0.3s ease;\n}\n\n.cta:hover:before {\n  width: 100%;\n  background: #d0bfe3;\n}\n\n.cta:hover svg {\n  transform: translateX(0);\n}\n\n.cta:active {\n  transform: scale(0.95);\n}\n\n.imgCont {\n  line-height: 0;\n  border-radius: 24px;\n  overflow: hidden;\n  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);\n  border: 1px solid rgba(0, 0, 0, 0.3);\n}\n\n.anchorImg {\n  width: 100%;\n  height: 50vh;\n  display: block;\n}\n\n.mainHomeContent {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 100vw;\n}\n\n.mainText {\n  width: 30vw;\n  background-color: rgba(208, 191, 227, 0.4);\n  aspect-ratio: 1;\n  clip-path: shape(\n    from 82.92% 44.88%,\n    curve to 84.59% 55.73% with 87.72% 50%,\n    curve to 83.77% 70.86% with 81.47% 61.45%,\n    curve to 74.28% 75.94% with 86.07% 80.26%,\n    curve to 59.06% 76.81% with 62.48% 71.62%,\n    curve to 48.48% 90.6% with 55.64% 81.99%,\n    curve to 33.84% 95.09% with 41.32% 99.21%,\n    curve to 26.43% 80.34% with 26.35% 90.96%,\n    curve to 17.94% 67.25% with 26.51% 69.71%,\n    curve to 8.62% 57.39% with 9.38% 64.79%,\n    curve to 11.86% 43.79% with 7.86% 50%,\n    curve to 14.24% 28.11% with 15.86% 37.57%,\n    curve to 19.3% 13.51% with 12.63% 18.64%,\n    curve to 34.94% 11.95% with 25.97% 8.38%,\n    curve to 50.06% 15.21% with 43.92% 15.53%,\n    curve to 64.83% 12.12% with 56.19% 14.89%,\n    curve to 75.89% 17.8% with 73.47% 9.35%,\n    curve to 78.22% 33% with 78.31% 26.24%,\n    curve to 82.92% 44.88% with 78.13% 39.76%\n  );\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  padding: 7.5rem;\n  text-align: center;\n  font-family: \"Roboto\", sans-serif;\n}\n\n\n.mainMenuContent {\n  padding: 2rem 10%;\n  width: 100vw;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n\n.menuSectionHeading {\n  font-family: \"Glass Antiqua\", cursive;\n  font-size: 3rem;\n  color: #234567;\n  margin: 3rem 0 2rem 0;\n  border-bottom: 2px solid #d0bfe3;\n}\n\n.menuGrid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 2.5rem;\n  width: 100%;\n  max-width: 1200px;\n}\n\n.menuItem {\n  padding: 2rem;\n  background: white;\n  border-radius: 24px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);\n  border: 1px solid rgba(0, 0, 0, 0.05);\n  transition: transform 0.3s ease;\n}\n\n.menuItem:hover {\n  transform: translateY(-10px);\n}\n\n.menuImgCont {\n  height: 200px;\n  width: 100%;\n  overflow: hidden;\n}\n\n.menuImgCont img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.menuInfo {\n  padding: 1.5rem;\n  text-align: center;\n}\n\n.menuInfo h3 {\n  font-family: \"Glass Antiqua\", sans-serif;\n  font-size: 1.8rem;\n  color: #234567;\n  margin-bottom: 0.5rem;\n}\n\n.menuInfo p {\n  font-size: 0.9rem;\n  color: #666;\n  margin-bottom: 1rem;\n  line-height: 1.4;\n}\n\n.price {\n  font-weight: 800;\n  color: #d0bfe3;\n  font-size: 1.2rem;\n}\n\n.mainContactContent {\n  padding: 4rem 10%;\n  width: 100vw;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  min-height: 60vh;\n}\n\n.contactHeading {\n  font-family: \"Glass Antiqua\", cursive;\n  font-size: 4rem;\n  color: rgb(127, 138, 147);\n  margin-bottom: 3rem;\n  text-align: center;\n}\n\n.contactGrid {\n  display: flex;\n  gap: 3rem;\n  width: 100%;\n  max-width: 900px;\n  justify-content: center;\n}\n\n.contactCard {\n  background: white;\n  flex: 1;\n  padding: 3rem 2rem;\n  border-radius: 30px;\n  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);\n  border-top: 8px solid #d0bfe3; /* Lavender accent on top this time */\n  text-align: center;\n}\n\n.contactCard h3 {\n  font-family: \"Glass Antiqua\", sans-serif;\n  font-size: 2.2rem;\n  color: #234567;\n  margin-bottom: 1.5rem;\n}\n\n.contactCard p {\n  font-family: \"Roboto\", sans-serif;\n  line-height: 1.8;\n  color: #555;\n  margin-bottom: 1rem;\n}\n\n.hoursList {\n  list-style: none;\n  font-family: \"Roboto\", sans-serif;\n  color: #555;\n}\n\n.hoursList li {\n  margin-bottom: 0.8rem;\n  display: flex;\n  justify-content: space-between;\n  border-bottom: 1px dashed #eee;\n  padding-bottom: 5px;\n}\n\n.hoursList span {\n  font-weight: 700;\n  color: #234567;\n}\n\n.contactFooter {\n  margin-top: 4rem;\n  font-style: italic;\n  color: #7f8a93;\n  font-family: \"Roboto\", sans-serif;\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurantpage/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurantpage/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js"
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
(module) {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://restaurantpage/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurantpage/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurantpage/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurantpage/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurantpage/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurantpage/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurantpage/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurantpage/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurantpage/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./img/milkshake-svgrepo-com.svg"
/*!***************************************!*\
  !*** ./img/milkshake-svgrepo-com.svg ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"83c28dd6fed27b6c30ae.svg\";\n\n//# sourceURL=webpack://restaurantpage/./img/milkshake-svgrepo-com.svg?\n}");

/***/ },

/***/ "./img/pexels-cesar-o-neill-26650613-34711204.jpg"
/*!********************************************************!*\
  !*** ./img/pexels-cesar-o-neill-26650613-34711204.jpg ***!
  \********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"744a2262a08ef80a7534.jpg\";\n\n//# sourceURL=webpack://restaurantpage/./img/pexels-cesar-o-neill-26650613-34711204.jpg?\n}");

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadContact: () => (/* binding */ loadContact)\n/* harmony export */ });\nfunction loadContact() {\n  const content = document.getElementById(\"content\");\n  content.innerHTML = \"\";\n\n     const contactContainer = document.getElementById(\"content\");\n     contactContainer.innerHTML = `\n    <div class=\"mainContactContent\">\n  <h2 class=\"contactHeading\">Visit the Lab</h2>\n  \n  <div class=\"contactGrid\">\n    <div class=\"contactCard\">\n      <h3>Reach Out</h3>\n      <p>123 Shake Boulevard<br>Flavor Town, FT 54321</p>\n      <p><strong>Phone:</strong> +1 (555) SHAKE-IT</p>\n      <p><strong>Email:</strong> hello@nothingbutshakes.com</p>\n    </div>\n\n    <div class=\"contactCard\">\n      <h3>Hours</h3>\n      <ul class=\"hoursList\">\n        <li><span>Mon - Thu:</span> 08:00 - 22:00</li>\n        <li><span>Fri - Sat:</span> 09:00 - 00:00</li>\n        <li><span>Sunday:</span> 10:00 - 20:00</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"contactFooter\">\n    <p>We’re always spinning something new. Follow the drift.</p>\n  </div>\n</div>\n     `;\n };\n\n//# sourceURL=webpack://restaurantpage/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _img_pexels_cesar_o_neill_26650613_34711204_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../img/pexels-cesar-o-neill-26650613-34711204.jpg */ \"./img/pexels-cesar-o-neill-26650613-34711204.jpg\");\n// 1. Import the image at the top\n\n\n\n/*below is innerHTML method. while learning I realised that it is prone to xss attacks. its just for demonstration. i am going to use different method as createElement*/\n/* export function loadHome() {\n     const homeContainer = document.getElementById(\"content\");\n     homeContainer.innerHTML = `\n     <div class=\"mainHomeContent\">\n       <div class=\"imgCont\">\n         <img class=\"anchorImg\"\n           src=\"${homeImage}\" \n           alt=\"Nothing But Shakes Hero\"\n         />\n       </div>\n       <div class=\"mainText\">\n         Premium ingredients. Hand-spun. Every single time. Welcome to Nothing But Shakes.\n       </div>\n     </div>\n     `;\n }\n*/\n/*Using Manual Dom Creation*/\nfunction loadHome() {\n    const content = document.getElementById(\"content\");\n    content.innerHTML = \"\";\n\n    const mainHome = document.createElement(\"div\");\n    mainHome.classList.add(\"mainHomeContent\");\n\n    const imgCont = document.createElement(\"div\");\n    imgCont.classList.add(\"imgCont\");\n\n    const anchorImg = document.createElement(\"img\");\n    anchorImg.classList.add(\"anchorImg\");\n    anchorImg.src = _img_pexels_cesar_o_neill_26650613_34711204_jpg__WEBPACK_IMPORTED_MODULE_0__;\n    anchorImg.alt = \"Nothing But Shakes Hero Image\";\n    imgCont.appendChild(anchorImg);\n\n    const mainText = document.createElement(\"div\");\n    mainText.classList.add(\"mainText\");\n    mainText.textContent = \"Premium ingredients. Hand spun every single time. Welcome to Nothing But Shakes where every sip tastes like fantasy!\";\n\n    mainHome.appendChild(imgCont);\n    mainHome.appendChild(mainText);\n    content.appendChild(mainHome);\n}\n\n//# sourceURL=webpack://restaurantpage/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\n\n\n\n(0,_home_js__WEBPACK_IMPORTED_MODULE_1__.loadHome)();\n\nconst navButtons = document.querySelectorAll(\".cta\");\n\nnavButtons.forEach((button) => {\n  button.addEventListener(\"click\", (e) => {\n    const tab = e.currentTarget.querySelector(\"span\").textContent.toLowerCase();\n\n    if (tab === \"home\") (0,_home_js__WEBPACK_IMPORTED_MODULE_1__.loadHome)();\n    if (tab === \"menu\") (0,_menu_js__WEBPACK_IMPORTED_MODULE_2__.loadMenu)();\n    if (tab === \"contact\") (0,_contact_js__WEBPACK_IMPORTED_MODULE_3__.loadContact)();\n  });\n});\n\n//# sourceURL=webpack://restaurantpage/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenu: () => (/* binding */ loadMenu)\n/* harmony export */ });\nconst shakes = [\n  {\n    name: \"Midnight Cocoa\",\n    desc: \"70% dark Belgian chocolate with a signature sea salt finish.\",\n    price: \"$8.50\",\n    category: \"chocolate\",\n  },\n  {\n    name: \"Hazelnut Heaven\",\n    desc: \"Roasted Piedmont hazelnuts and silky milk chocolate fudge.\",\n    price: \"$8.50\",\n    category: \"chocolate\",\n  },\n  {\n    name: \"Minty Choco\",\n    desc: \"Cool peppermint infusion with jagged dark chocolate chips.\",\n    price: \"$8.00\",\n    category: \"chocolate\",\n  },\n  {\n    name: \"Caramel Crunch\",\n    desc: \"Buttery salted caramel topped with handmade toffee bits.\",\n    price: \"$8.50\",\n    category: \"chocolate\",\n  },\n  {\n    name: \"Double Choco Fudge\",\n    desc: \"Thick brownie batter chunks and triple-churned chocolate cream.\",\n    price: \"$9.00\",\n    category: \"chocolate\",\n  },\n  {\n    name: \"Strawberry Bliss\",\n    desc: \"Fresh farm strawberries with a hint of vanilla bean and organic honey.\",\n    price: \"$7.00\",\n    category: \"fruit\",\n  },\n  {\n    name: \"Mango Tango\",\n    desc: \"Sun-ripened Alphonso mangoes blended with creamy Greek yogurt.\",\n    price: \"$7.50\",\n    category: \"fruit\",\n  },\n  {\n    name: \"Berry Blast\",\n    desc: \"A vibrant mix of blueberries, raspberries, and blackberries.\",\n    price: \"$8.0\",\n    category: \"fruit\",\n  },\n  {\n    name: \"Peach Perfect\",\n    desc: \"7olden peaches and a swirl of wildflower nectar.\",\n    price: \"$7.00\",\n    category: \"fruit\",\n  },\n  {\n    name: \"Pineapple Punch\",\n    desc: \"Tropical pineapple with a zesty lime touch and coconut milk.\",\n    price: \"$7.50\",\n    category: \"fruit\",\n  },\n];\n\nfunction createMenu(shake) {\n    const card = document.createElement(\"div\");\n    card.classList.add(\"menuItem\");\n\n    const title =document.createElement(\"h3\");\n    title.textContent = shake.name;\n\n    const description = document.createElement(\"p\");\n    description.textContent = shake.desc;\n\n    const priceTag = document.createElement(\"span\");\n    priceTag.classList.add(\"price\");\n    priceTag.textContent = shake.price;\n\n    card.append(title, description, priceTag);\n    return card;\n}\n\nfunction loadMenu() {\n    const content = document.getElementById(\"content\");\n    content.innerHTML = \"\";\n\n    const menuWrapper = document.createElement(\"div\");\n    menuWrapper.classList.add(\"mainMenuContent\");\n\n    const grid = document.createElement(\"div\");\n    grid.classList.add(\"menuGrid\");\n\n    shakes.forEach(shake => {\n        const item = createMenu(shake);\n        grid.appendChild(item);\n    });\n\n    menuWrapper.appendChild(grid);\n    content.appendChild(menuWrapper);\n}\n\n//# sourceURL=webpack://restaurantpage/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;