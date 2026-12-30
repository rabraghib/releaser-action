# 2.1.0

### Bug Fixes

* match tracked version files with patched minimatch ([#2](https://github.com/rabraghib/releaser-action/issues/2)) ([d1e0bce](https://github.com/rabraghib/releaser-action/commit/d1e0bce84551b18465d85bee8dd4d40f30740784))

### Features

* include extra files in the release commit ([#1](https://github.com/rabraghib/releaser-action/issues/1)) ([6fc49dd](https://github.com/rabraghib/releaser-action/commit/6fc49ddfe5ec000d969da72f2402365528eb1409))

# 2.0.0 (2026-10-23)

### Features

* require Node 24 and enforce safe releases ([e2653be](https://github.com/rabraghib/releaser-action/commit/e2653be827cdfece9d6baeec94d320d59f4aa3f0))

### BREAKING CHANGES

* Require a Node 24-capable runner, a clean checkout at the current remote branch head, and tracked JSON bump files containing version-file. Reject releases from PR and tag events.

## 1.3.4 (2022-08-09)

### Bug Fixes

* action output is not boolean ([0e6958b](https://github.com/rabraghib/releaser-action/commit/0e6958bb1d7c3047b7774eb0bbac70d6eceff898))

## 1.3.3 (2022-03-08)

### Bug Fixes

* correct {bump} value ([658b0d4](https://github.com/rabraghib/releaser-action/commit/658b0d45407207020427a0617fd61de9030a94ea))
* tags are not pushed ([e6a2ae7](https://github.com/rabraghib/releaser-action/commit/e6a2ae732111864e27ae12dacd724a81e329cf1c))

## 1.3.2 (2022-03-08)

### Bug Fixes

* use new lines instead of comma as bump-files seperator ([0893c71](https://github.com/rabraghib/releaser-action/commit/0893c7147bf2832651afe1cb7f6b96b537621f2d))

## 1.3.1 (2022-03-08)

### Bug Fixes

* tags name issue ([c287db5](https://github.com/rabraghib/releaser-action/commit/c287db5d99d25e65e3e26c8666498494f4396d18))

# 1.3.0 (2022-03-08)

### Bug Fixes

* bumping patch to the wrong version ([ea2a2d6](https://github.com/rabraghib/releaser-action/commit/ea2a2d6f9633a3b4f22ea133754aaaf6d0a31e48))
* change build commit scope ([58d3b72](https://github.com/rabraghib/releaser-action/commit/58d3b7200d64f946c4a9f2840108a3d9af127563))
* ensure all vars are integers ([4c38190](https://github.com/rabraghib/releaser-action/commit/4c3819013dfacbf480c79eef74aed6e57c0d3823))
* incorrect age calcualtion ([0fab10b](https://github.com/rabraghib/releaser-action/commit/0fab10b0a24f79994a9dbf8597a1f1cbcb0d111c))
* invalid changlog titles ([71f88d6](https://github.com/rabraghib/releaser-action/commit/71f88d6537a3bb0e6539fd0a375c40de81ba765b))
* invalid inputs ([f7303d7](https://github.com/rabraghib/releaser-action/commit/f7303d789ee9d15d860589bb40b49caa1b37a1ab))
* main entry not found error ([70d8a96](https://github.com/rabraghib/releaser-action/commit/70d8a96f2ed68f325b34680560259c0e1525412c))
* seprate build and release phases ([484919d](https://github.com/rabraghib/releaser-action/commit/484919d36213e6217a49aacc16ee9a61cc802163))
* set default value for github token ([fbf680f](https://github.com/rabraghib/releaser-action/commit/fbf680f5b5454e6265c32ee2695b7a6441ee12a9))

### Features

* add extra git tags support ([9e85e59](https://github.com/rabraghib/releaser-action/commit/9e85e59bcf3816c165ee1844bf571596455df5ca))
* **build:** build and package action ([3c643f3](https://github.com/rabraghib/releaser-action/commit/3c643f3db3382c8225bc68550e21c3ce0cda9050))
* initial commit ([7ab65fd](https://github.com/rabraghib/releaser-action/commit/7ab65fd8557ee4ceac4ccdfcc050520b926d72fb))
* test ([6f6bdbb](https://github.com/rabraghib/releaser-action/commit/6f6bdbba27295b3092b68f0d59874a2ef96f9eb7))
