<!--
Copyright 2018 Adobe

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
-->
Awards
====
Awards component written in HTL.

## Features

* Allows addition of tab panel components of varying resource type.
* Allowed components can be configured through policy configuration.
* Navigation to tab panels via tabs.
* Editing features for tab panels (adding, removing, editing, re-ordering).
* Allows deep linking into a specific tab by passing the tab id as the URL fragment.

### Use Object
The Tabs component uses the `com.hdfcbank.pws.core.models.CAConfigModel` Sling model as its Use-object.
The Tabs component uses the `com.hdfcbank.pws.core.models.AwardsSlingModel` Sling model as its Use-object.
The Tabs component uses the `com.hdfcbank.pws.core.models.SwiperModel` Sling model as its Use-object.

### Component Policy Configuration Properties
The component policy dialog allows definition of allowed components for the Awards.

### Edit Dialog Properties
The following properties are written to JCR for this Tabs component and are expected to be available as `Resource` properties:

- Properties : 
1. `./cfRootPath` - Provide the Path of Testimonial Content Fragment.

- Swiper Card : 
1. `./setting` - In Setting Tab You Can Configure different Setting like it should initialize on mobile only , slide per view , direction , space between slides , speed , etc.
2. `./navigation` - in Navigation Tab you can configure navigation tab. and you can define pagination and prev-next arrows.
3. `./Effects` - in Effects Tab you can Select Different Effects for you Swiper.
4. `./Accessibility` - in Accessibility You Can Provide Aria Label for Elements.
5. `./Responsive` - Configure Responsive Settings For Swiper.

The edit dialog also allows editing of Tabs items (adding, removing, naming, re-ordering).

## Client Libraries
CSS styling and JavaScript component. It should be added to a relevant site client library using the `embed` property.

## BEM Description
```
BLOCK cmp-tabs
    ELEMENT cmp-tabs__tablist
    ELEMENT cmp-tabs__tab
        MOD cmp-tabs__tab--active
    ELEMENT cmp-tabs__tabpanel
        MOD cmp-tabs__tabpanel--active
```

## JavaScript Data Attribute Bindings
Apply a `data-rightbgcolor"` attribute to the wrapper block to enable initialization of the JavaScript component. it will give border right color.

### Enabling Tabs Editing Functionality
The following properties and child nodes are required in the proxy component to enable full editing functionality for the Tabs:

1. `./cq:isContainer` - set to `{Boolean}true`, marks the Tabs as a container component
2. `./cq:editConfig` - `afterchilddelete`, `afterchildinsert` and `afterchildmove` listeners should be provided via
the edit configuration of the proxy. `_cq_editConfig.xml` contains the recommended actions and can be copied to the proxy component.

The default Tabs site Client Library provides a handler for message requests between the editor and the Tabs.
If the built-in Client Library is not used, a message request handler should be registered:
```
new Granite.author.MessageChannel("cqauthor", window).subscribeRequestMessage("cmp.panelcontainer", function(message) {
    if (message.data && message.data.type === "cmp-tabs" && message.data.id === myTabsHTMLElement.dataset["cmpPanelcontainerId"]) {
        if (message.data.operation === "navigate") {
            // handle navigation
        }
    }
});
```

The handler should subscribe to a `cmp.panelcontainer` message that allows routing of a `navigate` operation to ensure
that the UI component is updated when the active item is switched in the editor layer.

## Information
* **Vendor**: DEPT
* **Version**: v1
* **Compatibility**: AEM 6.3
* **Status**: production-ready
<!-- * **Documentation**: [https://www.adobe.com/go/aem\_cmp\_tabs\_v1](https://www.adobe.com/go/aem_cmp_tabs_v1) -->
