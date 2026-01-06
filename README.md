
node --experimental-sea-config sea-config.json

cp "$(realpath "$(command -v node)")" myapp

codesign --remove-signature myapp

sudo npx postject myapp NODE_SEA_BLOB sea-prep.blob \
--sentinel-fuse NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2 \
--macho-segment-name NODE_SEA

codesign --force --deep --sign - ./myapp

./myapp
