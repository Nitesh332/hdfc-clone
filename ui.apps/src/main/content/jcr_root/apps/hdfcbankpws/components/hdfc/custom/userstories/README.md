Testimonial
====
Testimonial component written in HTL.

## Features

* Provide Content Fragment Path of Testimonial and Data will Show of.
* Swiper slider will be configured on cards.

### Use Object
The Testimonial component uses the `com.hdfcbank.pws.core.models.TestimonialModel` Sling model as its Use-object.
The Testimonial component uses the `com.hdfcbank.pws.core.models.CAConfigModel` Sling model as its Use-object.

### Edit Dialog Properties
The following properties are written to JCR for this Testimonial component and are expected to be available as `Resource` properties:

- Properties : 
1. `./dataReference` - Provide the Path of Testimonial Content Fragment.

- Swiper : 
1. `./setting` - In Setting Tab You Can Configure different Setting like it should initialize on mobile only , slide per view , direction , space between slides , speed , etc.
2. `./navigation` - in Navigation Tab you can configure navigation tab. and you can define pagination and prev-next arrows.
3. `./Effects` - in Effects Tab you can Select Different Effects for you Swiper.
4. `./Accessibility` - in Accessibility You Can Provide Aria Label for Elements.
5. `./Responsive` - Configure Responsive Settings For Swiper.

## Client Libraries
The component provides a `testimonial.js` client library category that contains a js.

## BEM Description
```
BLOCK swiper
    ELEMENT swiper-container
      ELEMENT swiper-wrapper
        ELEMENT swiper-slide
```

## Information
* **Vendor**: Dept
* **Version**: v1
* **Compatibility**: AEM 6.5
* **Status**: production-ready
<!-- * **Component Library**: [https://www.adobe.com/go/aem\_cmp\_library\_tabs](https://www.adobe.com/go/aem_cmp_library_tabs) -->
