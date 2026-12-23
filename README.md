# Simple ID Provider App for Enonic XP

[![Actions Status](https://github.com/enonic/app-simple-idprovider/workflows/Gradle%20Build/badge.svg)](https://github.com/enonic/app-simple-idprovider/actions)
[![License](https://img.shields.io/github/license/enonic/app-simple-idprovider.svg)](http://www.apache.org/licenses/LICENSE-2.0.html)

This ID Provider contains a simple login/logout page to authenticate your local users.
(Optional) Provides a password reset mechanism.
(Optional) Retrieves and displays the Gravatar picture of a logged in user.

## Usage

### Step 1: Install the application
1. In the admin tool "Settings" of your Enonic XP installation, open "Applications" and click on "Install".
2. Select the tab "Enonic Market", find "Simple ID Provider", and click on the link "Install".

On start, the app creates an ID provider called "Simple ID Provider" (`simpleid`), unless an ID provider is already using the app.

### Step 2: Configure the ID provider and email authentication
In the admin tool "Settings", open "ID Providers", select "Simple ID Provider", click on "Edit" and then on the edit icon next to the application.

Configure the ID Provider:
* Title: Title used by the login/logout page
* Site name: Name of the site used in the subject and body of emails sent to users (password reset, two-factor authentication code)
* Theme: Display theme of the login/logout page
* Gravatar picture: If enabled, the Gravatar picture of the logged in user will be displayed on the logout page
* (Optional) Session timeout: Session timeout (in seconds). By default, the value of session.timeout from com.enonic.xp.web.jetty.cfg
* (Optional) URL to be redirected to after successful login: Page where the user will go after login, instead of the site URL
* (Optional) Enable two-factor email authentication: If enabled, users get a login code sent to their email address when logging in
* (Optional) Enable forgot password: If enabled, the login page will propose a password reset mechanism


You need to have set up the mail configuration for forgot password and two-factor email authentication.
(See [Mail Configuration](https://developer.enonic.com/docs/xp/stable/deployment/config#mail) for more information).

* (Optional) Email author: The author of the emails sent to users. If empty, the default sender from the XP config is used
* (Optional) ReCaptcha Site Key / ReCaptcha Secret Key: Fill in both to add a reCaptcha field to the forgot password form.

You need to have registered your website on reCaptcha (See [reCaptcha](https://www.google.com/recaptcha/admin) for more information).

### Step 3: Configure the virtual host and create users
1. Edit the configuration file "com.enonic.xp.web.vhost.cfg", and set the ID provider to your virtual host.
(See [Virtual Host Configuration](https://developer.enonic.com/docs/xp/stable/deployment/config#vhost) for more information).

    ```ini
    enabled=true

    mapping.admin.host = localhost
    mapping.admin.source = /admin
    mapping.admin.target = /admin
    mapping.admin.idProvider.system = default

    mapping.mysite.host = localhost
    mapping.mysite.source = /
    mapping.mysite.target = /site/default/master/mysite
    mapping.mysite.idProvider.simpleid = default
    ```

2. In the admin tool "Settings", open "Users", click on "New" and select "Simple ID Provider" to create the users that will log in.


## Releases and Compatibility

| App version | Required XP version |
|-------------|---------------------|
| 3.0.0       | 8.1.1               |
| 2.2.0       | 7.7.4               |
| 1.2.2       | 6.13.0              |

### Release notes for 3.0.0

Breaking changes:

* Requires Enonic XP 8.
* The ID provider configuration form has been simplified:
    * The "Two-factor email authentication" and "Forgot password" item sets are now checkboxes, "Enable two-factor email authentication" and "Enable forgot password".
    * "Email author" has moved out of the "Forgot password" set to the top level and is used for all emails sent by the app.
    * The "ReCaptcha" set has been replaced by two top-level fields, "ReCaptcha Site Key" and "ReCaptcha Secret Key".

  Values saved with a previous version are still used, but only until the ID provider is saved again.
  They are not shown in the new form, so tick the checkboxes and re-enter the email author and reCaptcha keys before saving.
* "Email author" no longer has a default value. If it is empty, the default sender from the XP mail configuration is used.

Other changes:

* The app creates a default ID provider (`simpleid`) on start if no ID provider is using it.
* Two-factor email login no longer requires an existing session.
* Fixed undefined site name in two-factor emails.
* Fixed the forgot password page failing with 500 when forgot password is not configured.


## Building and deploying

Build this application from the command line. Go to the root of the project with the Enonic CLI:

    enonic project build

To deploy the app with the Enonic CLI:

    enonic project deploy


## Releasing new version

To release a new version of this app:

Update the `version` in gradle.properties on the master branch.
This should trigger a Github action that publishes the app.
