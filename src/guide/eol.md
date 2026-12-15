# Passwordless.dev End of Life

On **January 28, 2027**, Bitwarden will end support for Passwordless.dev. The hosted service and API will be disabled and repositories will stop receiving security updates. Use this document for more information on what end-of-life (EOL) will look like for Passwordless.dev.

## When will the service and API stop working?

The hosted service, API, and admin console will be concurrently disabled on **January 28, 2027**. Extensions will not be possible, so Bitwarden recommends migrating as soon as you receive notice of EOL.

::: warning
On January 28, 2027, users will lose the ability to authenticate with any login flow that depends on Passwordless.dev.
:::

## Can I export my data and API keys prior to shutdown?

Yes, until January 28, 2027 it is possible to export your data. If you need help exporting your data, [contact Bitwarden support](https://bitwarden.com/contact/) with the **Passwordless.dev** product option selected.

::: warning
On January 28, 2027, any unexported data will be lost. Data will be deleted starting that day, and notice will be sent via email once it has been deleted.
:::

## Is there a recommended migration path?

Bitwarden recommends moving to an active hosted solution, such as [Corbado](https://corbado.com) or another provider. [Contact Bitwarden support](https://bitwarden.com/contact/) for migration guidance.

## What will happen to code, images, and packages?

All Passwordless.dev repositories **will be archived**, however they will remain open source and public. The Passwordless.dev server was [designed to allow self-hosting](https://github.com/bitwarden/passwordless-server/tree/main/self-host) and, since the source code will remain public, you could opt to self-host the server rather than migrate to Corbado.

The **official Docker image will be deleted**, so to self-host the server you'd need to build an image directly from the Dockerfile of a cloned or forked repo. No license will be required if you choose to self-host the server in this way.

Please note, however, that all Passwordless.dev repositories will **stop receiving security updates** effective January 28, 2027.

::: info
The NuGet and npm packages for Passwordless.dev will remain available, however they will be marked **deprecated** and receive no further updates.
:::

## How will my subscription and billing be handled?

Billing for Passwordless.dev **ended fully on December 8, 2026**. A 100% discount was applied to all subscriptions for all invoices between that date and EOL, so you **will not be charged for any usage** after December 8, 2026. No action by you is required; on January 28, 2027, shutdown procedures will include **automatic cancellation** of any existing subscription.

## Where do I get support?

[Contact Bitwarden support](https://bitwarden.com/contact/) with the **Passwordless.dev** product option selected for any help during the transition. The `support@passwordless.dev` inbox is no longer actively monitored.
