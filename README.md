# Payload Blank Template

This template comes configured with the bare minimum to get started on anything you need.

## Local development

1. Copy `.env.example` to `.env` and set `PAYLOAD_SECRET` to a random value, for example with `openssl rand -hex 32`.
2. Link this checkout to the Vercel project and pull its development credentials.

   ```sh
   vercel link --project swagdog --scope gedankenessen
   vercel env pull .env.local --scope gedankenessen
   ```

3. Run `pnpm install` and `pnpm dev`, then open `http://localhost:3000/admin`.

Next.js reads `POSTGRES_URL` and `BLOB_READ_WRITE_TOKEN` from `.env.local`. The Vercel environments currently share the same database and Blob store. Payload uses explicit migrations for schema changes in every environment.

For standalone local development, set `POSTGRES_URL` in `.env` to your own Postgres database and omit the Vercel env pull. Run `pnpm payload migrate` to initialize that database. When `BLOB_READ_WRITE_TOKEN` is unset, Payload stores uploads locally.

After changing the Payload GraphQL schema, run `pnpm generate:graphql` to refresh `schema.graphql` and `src/graphql-env.d.ts`. For gql.tada completion in VS Code, select **TypeScript: Select TypeScript Version** and choose **Use Workspace Version**.

## Deployment

The Vercel project uses Neon for Postgres and Vercel Blob for the `media` collection. Vercel supplies the storage credentials and `PAYLOAD_SECRET` to preview and production deployments. Files in the Blob store are public, matching the collection's public read access.

Apply new Payload migrations to the database used by the target environment before deploying. Run `pnpm payload migrate` with that environment's `POSTGRES_URL`. Use `vercel` for a preview deployment or `vercel --prod` for production.

## How it works

The Payload config is tailored specifically to the needs of most websites. It is pre-configured in the following ways:

### Collections

See the [Collections](https://payloadcms.com/docs/configuration/collections) docs for details on how to extend this functionality.

- #### Users (Authentication)

  Users are auth-enabled collections that have access to the admin panel.

  For additional help, see the official [Auth Example](https://github.com/payloadcms/payload/tree/3.x/examples/auth) or the [Authentication](https://payloadcms.com/docs/authentication/overview#authentication-overview) docs.

- #### Media

  This collection stores uploads and their metadata. The admin panel can upload files directly to Vercel Blob when the storage token is configured.

## Questions

If you have any issues or questions, reach out to us on [Discord](https://discord.com/invite/payload) or start a [GitHub discussion](https://github.com/payloadcms/payload/discussions).
