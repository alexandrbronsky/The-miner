# Approved asset inbox

1. Ensure the owner approved the stage and that prototypes/NNN/SHA256SUMS.txt contains the exact approved asset names and SHA-256 values.
2. Upload ZIPs named NNN-01.zip, NNN-02.zip, etc. here using GitHub's browser uploader; each ZIP must be below 25 MiB. ZIP entries must be plain filenames from the stage manifest, without subdirectories.
3. Commit to main. The Import approved assets workflow checks all assets against the manifest, refuses mismatched files and never runs archive contents. Incomplete batches remain pending. A verified batch is committed to prototypes/NNN/ and the inbox copies are removed from the current tree. Check IMPORT_RECEIPT.md and the workflow run before marking publication complete.
4. Existing root index.html is not modified. Do not upload secrets, unapproved prototypes or private conversation exports to this public repo.

This is a user-assisted transfer bridge, not direct access to ChatGPT local storage.
