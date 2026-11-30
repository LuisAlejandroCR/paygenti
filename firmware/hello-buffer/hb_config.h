// hb_config.h: where hello-buffer finds Queue Doctor. Not secret: the PC's LAN address and the port of Queue Doctor's box proxy
// (queue-doctor scripts/box-proxy.mjs, plain http on the LAN -> the local https dev server). Change QD_URL when the PC's IP changes.
#pragma once
#define QD_URL "http://192.168.68.50:3003"
