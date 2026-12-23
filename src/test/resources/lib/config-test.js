const authMock = require('/lib/xp/mock/auth');
const configLib = require('/lib/config');
const assert = require('/lib/xp/testing');

exports.testGetSiteReadsTopLevelSiteName = function () {
    authMock.mockIdProviderConfig({
        title: "User Login",
        siteName: "Acme Corp",
        forgotPassword: {
            email: "noreply@example.com",
            site: "OldSite"
        }
    });

    assert.assertEquals("Acme Corp", configLib.getSite());
};

exports.testGetSiteFallsBackToForgotPasswordSite = function () {
    authMock.mockIdProviderConfig({
        title: "User Login",
        forgotPassword: {
            email: "noreply@example.com",
            site: "LegacySite"
        }
    });

    assert.assertEquals("LegacySite", configLib.getSite());
};

exports.testGetSiteFallsBackToTitleWhenTwoFactorEnabledAndForgotPasswordDisabled = function () {
    authMock.mockIdProviderConfig({
        title: "Acme Login",
        twoFactorEmail: true
    });

    assert.assertEquals("Acme Login", configLib.getSite());
};

exports.testGetSiteReturnsDefinedValueWhenOnlyTitleIsSet = function () {
    authMock.mockIdProviderConfig({
        title: "User Login"
    });

    const site = configLib.getSite();
    assert.assertNotNull(site);
    assert.assertTrue(site !== undefined);
    assert.assertTrue(site.indexOf("undefined") === -1);
};

exports.testGetForgotPasswordEnabledWhenItemSetPresentWithoutSite = function () {
    // Regression guard: the feature must be enabled by the forgotPassword ItemSet
    // being present, not by the removed `site` field.
    authMock.mockIdProviderConfig({
        title: "User Login",
        forgotPassword: {
            email: "noreply@example.com"
        }
    });

    const forgotPassword = configLib.getForgotPassword();
    assert.assertNotNull(forgotPassword);
    assert.assertEquals("noreply@example.com", forgotPassword.email);
};

exports.testGetForgotPasswordNullWhenItemSetAbsent = function () {
    authMock.mockIdProviderConfig({
        title: "User Login"
    });

    assert.assertTrue(configLib.getForgotPassword() === null);
};

exports.testGetSiteKeyAndSecretKeyWhenForgotPasswordAbsent = function () {
    authMock.mockIdProviderConfig({
        title: "User Login"
    });

    assert.assertTrue(!configLib.getSiteKey());
    assert.assertTrue(!configLib.getSecretKey());
};

exports.testGetEmailAndRecaptchaFromTopLevelFields = function () {
    authMock.mockIdProviderConfig({
        title: "User Login",
        forgotPassword: true,
        email: "sender@example.com",
        reCaptchaSiteKey: "site",
        reCaptchaSecretKey: "secret"
    });

    assert.assertTrue(!!configLib.getForgotPassword());
    assert.assertEquals("sender@example.com", configLib.getEmail());
    assert.assertEquals("site", configLib.getSiteKey());
    assert.assertEquals("secret", configLib.getRecaptcha().secretKey);
};

exports.testGetForgotPasswordNullWhenUnchecked = function () {
    authMock.mockIdProviderConfig({
        title: "User Login",
        forgotPassword: false
    });

    assert.assertTrue(configLib.getForgotPassword() === null);
    assert.assertTrue(configLib.getRecaptcha() === null);
};

exports.testGetEmailAndRecaptchaFallBackToLegacyForgotPasswordSet = function () {
    authMock.mockIdProviderConfig({
        title: "User Login",
        forgotPassword: {
            email: "legacy@example.com",
            reCaptcha: {
                siteKey: "legacySite",
                secretKey: "legacySecret"
            }
        }
    });

    assert.assertTrue(!!configLib.getForgotPassword());
    assert.assertEquals("legacy@example.com", configLib.getEmail());
    assert.assertEquals("legacySite", configLib.getRecaptcha().siteKey);
    assert.assertEquals("legacySecret", configLib.getSecretKey());
};
