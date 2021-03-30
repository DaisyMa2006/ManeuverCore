# XmSioWeb

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 7.3.8.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via [Protractor](http://www.protractortest.org/).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).

## 1) Work in project with single spa:    
Change script package.json:
You can place any port for the --deploy-url, for this example port 4500 was added

    "scripts": {
        "start": "npm run serve:single-spa",
        "build": "npm run build:single-spa",
        "build:single-spa": "ng build --prod --deploy-url http://localhost:4500/",
        "serve:single-spa": "ng serve --disable-host-check --port 4500 --deploy-url http://localhost:4500/ --live-reload false"
    ...

Note: For `production` you must add the following domain to the --deploy-url:
    https://mvm-xm-sio-maneuver-qas2.azurewebsites.net/
    
## 2) Change angular.json the following properties with the corresponding values:
    "projects": {
        "Xm-Sio-Web": {
            ...
            "architect":
                "builder": "single-spa-angular:build",
                ...
                "options": {
                    "main": "src/main.single-spa.ts",
                ...

            "serve":
                "builder": "single-spa-angular:dev-server",
                "options": {
                    "browserTarget": "Xm-Sio-Web:single-spa"   
            ...

## 3) For run project with single spa with the command :
    npm start

## 1) Work in project without single spa    
Change script package.json:
You can place any port for the --deploy-url, for this example port 4500 was added
    
    "scripts": {
        "ng": "ng",
        "start": "ng serve",
        "build": "ng build",
        "build:single-spa": "ng build --prod --deploy-url http://localhost:4500/",
        "serve:single-spa": "ng serve --disable-host-check --port 4500 --deploy-url http://localhost:4500/ --live-reload false"
    ...

Note: For `production` you must add the following domain to the --deploy-url:
    https://mvm-xm-sio-maneuver-qas2.azurewebsites.net/


## 2) Work in project without single spa
change angular.json the following properties with the corresponding values

        architect
            "builder": "@angular-devkit/build-angular:browser",
            "main": "src/main.ts",
        serve
            "builder": "@angular-devkit/build-angular:dev-server",
             "options": {
                "browserTarget": "Xm-Sio-Web:build"
        ...


## 3) For run project without single spa with the command 
    npm serve

## Images single spa load
    // Doesn't work with single-spa
    const imageUrl = '/assets/yoshi.png';

    import { assetUrl } from 'src/single-spa/asset-url';
    // Works great with single-spa
    const imageUrl = assetUrl('yoshi.png')

## Load images with spa on html example:
    <img [src]="'your-image.png' | assetUrl" />