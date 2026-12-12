# image-widget

An Android home-screen widget that shows several images of your choice and lets you switch between them (tap to go to the next one, optionally rotate on a timer). The images can be anything: QR codes (LinkedIn, WeChat, and others), photos, posters or notes. QR codes are only one possible image source, not a core concept of the widget.

Status: early validation. The first spikes (see `spikes/README.md`) checked that an Expo app can drive a home-screen widget (`expo-widgets` with `enableAndroid`, or `react-native-android-widget`) that shows an image and switches to the next one on tap. They used generated QR codes as the test images. Next: pick several images from the photo library and show them in the widget.

## License

Apache-2.0, see `LICENSE` and `NOTICE`.
