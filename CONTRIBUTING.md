# Contribution workflow

`main` is the production branch. Work belongs on `dev` first.

1. Make changes on `dev`.
2. Push `dev` and wait for the Quality gate workflow to pass.
3. Open a pull request from `dev` into `main`.
4. Merge only after lint, type-check and production build pass.

The live AWS deployment should be connected to `main`, never directly to local work or `dev`.
