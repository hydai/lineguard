window.BENCHMARK_DATA = {
  "lastUpdate": 1797260536799,
  "repoUrl": "https://github.com/hydai/lineguard",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "8ad6568b07638473c4a3cf58df001144483e0e61",
          "message": "fix: add git user configuration in benchmark workflow\n\n- Configure git user.name and user.email for GitHub Actions bot\n- Prevents \"Author identity unknown\" error when creating gh-pages branch\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-Authored-By: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-12T06:14:19+08:00",
          "tree_id": "1d9f780667ada8b00396bee7f3411a667bc61d96",
          "url": "https://github.com/hydai/lineguard/commit/8ad6568b07638473c4a3cf58df001144483e0e61"
        },
        "date": 1752272198653,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0013332274322092224,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0013063631200256741,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.0009778145773968927,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0018261996326366563,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.005002390938202236,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "41df0f51e86666aa9dcc9593254380454b8669a9",
          "message": "chore(version): bump to v0.1.1\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-07-12T06:29:42+08:00",
          "tree_id": "4d6eaaef2ca49b8a8f994068570bdca8817dfaf8",
          "url": "https://github.com/hydai/lineguard/commit/41df0f51e86666aa9dcc9593254380454b8669a9"
        },
        "date": 1752273120367,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001334727462768362,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0013282277418985712,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.0009766852344474395,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0018293818798352536,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.00499782435798507,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "36a96823ca05b9b476b092333f43a895056ffd63",
          "message": "feat: add verbose output for git range information\n\nWhen using --from and --to flags with --verbose, lineguard now displays:\n- The git commit range being checked\n- The number of changed files\n- A list of all changed files in the range\n\nThis helps users understand which files are being checked when using\ngit range filtering.\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-Authored-By: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-12T07:11:09+08:00",
          "tree_id": "6ce5560ab6bf009690d81a4c56835b031178a429",
          "url": "https://github.com/hydai/lineguard/commit/36a96823ca05b9b476b092333f43a895056ffd63"
        },
        "date": 1752275576018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0013268042492810468,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.001322751037692311,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.0009592457361105221,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0018462910797485356,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.005045486110188678,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "98ef19ac3c7e00daa5b538c2c9d9a19c08844904",
          "message": "chore(version): bump to v0.1.2\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-07-12T07:12:39+08:00",
          "tree_id": "adc125b6cc514bd9c22edd0647434d63d1e45dad",
          "url": "https://github.com/hydai/lineguard/commit/98ef19ac3c7e00daa5b538c2c9d9a19c08844904"
        },
        "date": 1752275636206,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0013243070874631052,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0013056224165183751,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.000965014068167538,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0018203332540597257,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0049678762890167,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "7efbe84aaf7bfb4aaa05dff432b0e3649fc7013d",
          "message": "fix: resolve benchmark CI failure due to non-zero exit codes\n\n- Remove test files with lint issues that caused exit code 1\n- Add --ignore-failure flag to hyperfine for robustness\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-Authored-By: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-12T12:47:47+08:00",
          "tree_id": "1d96a89b6cbe555cb450bc96accb47bb3342f411",
          "url": "https://github.com/hydai/lineguard/commit/7efbe84aaf7bfb4aaa05dff432b0e3649fc7013d"
        },
        "date": 1752295754382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018894703006151292,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005944497243636364,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.0571906778614815,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07731343539219511,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07928680250857142,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "29fca6756490f3ed51f0de6ddca5033a03498b85",
          "message": "Improve error messages and test assertions based on reviewer feedback\n\n- Enhanced git error messages to include stderr output for better debugging\n- Updated test assertions to use .code(1) instead of .failure() when issues are found\n- Added better error context in test helper functions with .with_context()\n- Maintained .failure() for actual error conditions (invalid refs, missing repos)\n\nThis provides more specific and helpful error information for both users and developers.\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-07-13T15:17:19+08:00",
          "tree_id": "0f6a62f7747a8a265444797f40e2bcd88e6cf404",
          "url": "https://github.com/hydai/lineguard/commit/29fca6756490f3ed51f0de6ddca5033a03498b85"
        },
        "date": 1752391114073,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001907066064775088,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006074990415643566,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058256450508301895,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07699856778555557,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07952673595435898,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "13c4c41df11a316d961282493ae802d932a7a07e",
          "message": "chore(version): bump to v0.1.4\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-07-13T15:18:11+08:00",
          "tree_id": "282b2c25898aa23325b77b24eb29d9601425ab25",
          "url": "https://github.com/hydai/lineguard/commit/13c4c41df11a316d961282493ae802d932a7a07e"
        },
        "date": 1752391210320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019214410093064075,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005842621946637747,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05705907499259261,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07572762465,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07846487975897434,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "02f43522e3d24b8e8ef1c5e4d4fbfd5c93164457",
          "message": "docs: add shell command alternatives to README\n\nAdd comprehensive shell command alternatives for users who prefer not to install LineGuard:\n- Basic file checking with find and grep\n- Automatic fixing of issues\n- Git integration examples\n- Advanced usage with GNU parallel\n- Shell function for .bashrc/.zshrc\n- Feature comparison table\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-Authored-By: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-13T21:45:07+08:00",
          "tree_id": "f1ad4d79b9a3bc18141ec41f3d3a44447cacb6fb",
          "url": "https://github.com/hydai/lineguard/commit/02f43522e3d24b8e8ef1c5e4d4fbfd5c93164457"
        },
        "date": 1752414396072,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001949726795698924,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0059507363208791235,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05747028146296295,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07705007677777778,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0792765894871795,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c16199d1f9717b5706174d13f00846ea641e1e60",
          "message": "ci(deps): bump actions/configure-pages from 4 to 5 (#12)\n\nBumps [actions/configure-pages](https://github.com/actions/configure-pages) from 4 to 5.\n- [Release notes](https://github.com/actions/configure-pages/releases)\n- [Commits](https://github.com/actions/configure-pages/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/configure-pages\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-14T12:01:36+08:00",
          "tree_id": "632861877428f6534415215ea938ba83cfc78fe0",
          "url": "https://github.com/hydai/lineguard/commit/c16199d1f9717b5706174d13f00846ea641e1e60"
        },
        "date": 1752465779580,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018990030263192194,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00586698295094092,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.057409546521818185,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07470471464,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07877236478615383,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef01c1225b767f80d9154e587f870a1f72626d6d",
          "message": "fix: apply lineguard to its own repo (#13)\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-07-14T19:50:26+08:00",
          "tree_id": "3c11bd953098f62856ec54729db5e1d41743474a",
          "url": "https://github.com/hydai/lineguard/commit/ef01c1225b767f80d9154e587f870a1f72626d6d"
        },
        "date": 1752493901621,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001885654746765476,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005854921919783077,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.056423526208888894,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07626727560378378,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08041786627714288,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2da3ca01b863abe563bd08195fc338056bf5f0d2",
          "message": "ci: optimize GitHub Actions workflows to reduce usage (#14)\n\n- Remove beta/nightly Rust testing (reduce test matrix from 9 to 3 jobs)\n- Add path filtering to skip runs for documentation-only changes\n- Prevent duplicate runs when PRs are merged (push/PR overlap)\n- Add concurrency control to cancel outdated workflow runs\n- Restrict benchmark runs to master push, manual trigger, or PRs with 'benchmark' label\n- Move coverage job to master-only execution\n- Add caching for cargo-audit and cargo-tarpaulin tools\n- Fix cargo upgrade command for newer cargo-edit versions\n- Limit size-check job to PRs only\n\nThese optimizations should reduce GitHub Actions usage by ~60-70% while\nmaintaining necessary CI/CD quality checks.\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-15T13:31:25+08:00",
          "tree_id": "176d19992b01816a7cafbb6034d524a119c3661f",
          "url": "https://github.com/hydai/lineguard/commit/2da3ca01b863abe563bd08195fc338056bf5f0d2"
        },
        "date": 1752557556617,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018906322710699227,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005865893790023313,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05716697898000002,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07519095250439024,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07785223658256409,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd26e5cde4f48a67ca2b5122047d97308a824ef8",
          "message": "chore(coverage): improve the coverage (#15)\n\n* chore(coverage): improve the coverage\n\nSigned-off-by: hydai <z54981220@gmail.com>\n\n* chore(lineguard): apply lineguard again\n\nSigned-off-by: hydai <z54981220@gmail.com>\n\n* fix: the edge cases\n\nSigned-off-by: hydai <z54981220@gmail.com>\n\n* fix: the error on windows\n\nSigned-off-by: hydai <z54981220@gmail.com>\n\n* fix: apply the gemini review comments\n\nSigned-off-by: hydai <z54981220@gmail.com>\n\n---------\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-07-16T03:10:28+08:00",
          "tree_id": "f36033ac80071bbb661adc91ee29b1668d998e75",
          "url": "https://github.com/hydai/lineguard/commit/cd26e5cde4f48a67ca2b5122047d97308a824ef8"
        },
        "date": 1752606770965,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001887565528987854,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00579639609868132,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05558521459818182,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07352463811170734,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07697618600162161,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b12b80647cf706595dad824929cd09d34435bfa",
          "message": "fix(ci): update existing PR comment instead of creating new ones for binary size report (#16)\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-16T03:15:45+08:00",
          "tree_id": "b23fc3d30e7f9e1224ae18fbc7f2ac5f883961f6",
          "url": "https://github.com/hydai/lineguard/commit/8b12b80647cf706595dad824929cd09d34435bfa"
        },
        "date": 1752607022820,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018764783768600688,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005800593262939862,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.055296727612727276,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07515886530585368,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07667548316857144,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "d4f1e291b59128771f62cc1066b51a5ac4668761",
          "message": "fix: correct MockOutput example in CONTRIBUTING.md\n\nFix MockOutput usage example to match actual API:\n- Remove non-existent set_color_support() method\n- Fix buffer assertion: use get_output() instead of direct buffer access\n- Add missing Color import statement\n- Use contains_colored() method for colored output verification\n- Correct write_line() behavior: produces [\"Hello\", \"\\n\"] not [\"Hello\\n\"]\n\nThe example now accurately demonstrates MockOutput's actual API.\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-Authored-By: Claude <noreply@anthropic.com>",
          "timestamp": "2025-07-17T15:05:44+08:00",
          "tree_id": "b6fc764741519d19c686f3d839c0d85d1a1b22ad",
          "url": "https://github.com/hydai/lineguard/commit/d4f1e291b59128771f62cc1066b51a5ac4668761"
        },
        "date": 1752736020887,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019066062010158205,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005974001913362832,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.056844390086666675,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07495592063951219,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0788517850353846,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7077b08545abf3c57557f9f30410104b6fdf26f1",
          "message": "chore(deps): bump serde_json from 1.0.140 to 1.0.141 (#18)\n\nBumps [serde_json](https://github.com/serde-rs/json) from 1.0.140 to 1.0.141.\n- [Release notes](https://github.com/serde-rs/json/releases)\n- [Commits](https://github.com/serde-rs/json/compare/v1.0.140...v1.0.141)\n\n---\nupdated-dependencies:\n- dependency-name: serde_json\n  dependency-version: 1.0.141\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-22T10:34:41+08:00",
          "tree_id": "7adc2059cf3daaf79f3bddbd53250fc6b2e6a7e0",
          "url": "https://github.com/hydai/lineguard/commit/7077b08545abf3c57557f9f30410104b6fdf26f1"
        },
        "date": 1753151809407,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001907651478448567,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005966534575555558,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05745306613259261,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07776031406777778,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07899889104,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e00e19a9c98eace5904fd670f7ed7c1c6216a5a0",
          "message": "chore(deps): bump toml from 0.9.2 to 0.9.4 (#19)\n\nBumps [toml](https://github.com/toml-rs/toml) from 0.9.2 to 0.9.4.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v0.9.2...toml-v0.9.4)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 0.9.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-04T16:11:35+08:00",
          "tree_id": "98a577daac35cfa161561b922fc0fefa78094e7d",
          "url": "https://github.com/hydai/lineguard/commit/e00e19a9c98eace5904fd670f7ed7c1c6216a5a0"
        },
        "date": 1754295167536,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001898998361847915,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00586876333010941,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05710044630727272,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07630844546780488,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07873193262102565,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0e80abe65d22a6e38f400621bb4973b363a5ea3",
          "message": "chore(deps): bump serde_json from 1.0.141 to 1.0.142 (#20)\n\nBumps [serde_json](https://github.com/serde-rs/json) from 1.0.141 to 1.0.142.\n- [Release notes](https://github.com/serde-rs/json/releases)\n- [Commits](https://github.com/serde-rs/json/compare/v1.0.141...v1.0.142)\n\n---\nupdated-dependencies:\n- dependency-name: serde_json\n  dependency-version: 1.0.142\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-04T16:34:47+08:00",
          "tree_id": "fd3abaad09b3f3cef0ce61c3266ef916c417c02d",
          "url": "https://github.com/hydai/lineguard/commit/b0e80abe65d22a6e38f400621bb4973b363a5ea3"
        },
        "date": 1754296613959,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019075730683134596,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005940348934490238,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.057068976320833346,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07751997407499998,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07940233685555557,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c68d33c15efd4cf33e58b4e58bb93cb04ba0d939",
          "message": "chore(deps): bump clap from 4.5.41 to 4.5.42 (#21)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.5.41 to 4.5.42.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.5.41...clap_complete-v4.5.42)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.5.42\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-04T16:42:01+08:00",
          "tree_id": "23cc29e88a2c493568639329d27aacb794259030",
          "url": "https://github.com/hydai/lineguard/commit/c68d33c15efd4cf33e58b4e58bb93cb04ba0d939"
        },
        "date": 1754297034890,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019025071662222216,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006026221301785714,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058290083233333345,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07705338695555555,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07995711565000002,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "91e4cf5161ed26e346226c851f7afb7b038de832",
          "message": "chore: apply cargo fmt and clippy\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-09-12T16:16:38+08:00",
          "tree_id": "9d7fd9ec77a6d86ebf24d8295a686f830b622a5a",
          "url": "https://github.com/hydai/lineguard/commit/91e4cf5161ed26e346226c851f7afb7b038de832"
        },
        "date": 1757665079328,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001905797412173915,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005874794426117137,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05739459022181818,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06064447960521739,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07719380868102567,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7289ca26577bcd493c3d65182666ca7ba83b59f0",
          "message": "ci(deps): bump actions/checkout from 4 to 5 (#24)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 4 to 5.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-12T16:48:10+08:00",
          "tree_id": "aff8620a14256d18ebd335bb705d1bbc257307f2",
          "url": "https://github.com/hydai/lineguard/commit/7289ca26577bcd493c3d65182666ca7ba83b59f0"
        },
        "date": 1757666974011,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019085587185714264,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005853742782299355,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05619073427636363,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06051526746,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0777853268345946,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "distinct": true,
          "id": "2f9533ae440d2a7bb9962c2eee677d56cb965e15",
          "message": "chore(version): bump to v0.1.5\n\nSigned-off-by: hydai <z54981220@gmail.com>",
          "timestamp": "2025-09-12T16:52:14+08:00",
          "tree_id": "aa05bc3519e09898c0644d582c3f99810796555d",
          "url": "https://github.com/hydai/lineguard/commit/2f9533ae440d2a7bb9962c2eee677d56cb965e15"
        },
        "date": 1757667233858,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019006136640303374,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006158519999115052,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058226709675000016,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06115040077999998,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07786350591538461,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6cc99b85831992da740ec35a2b85699f161b211",
          "message": "chore: update dependencies (#63)\n\nUpdate all dependencies to latest compatible versions:\n- clap 4.5.47 -> 4.5.54\n- serde 1.0.219 -> 1.0.228\n- regex 1.11.2 -> 1.12.2\n- anyhow 1.0.99 -> 1.0.100\n- tempfile 3.22.0 -> 3.24.0\n- and many more transitive dependencies\n\nPin assert_cmd to ~2.0 to avoid breaking API changes in 2.1+ that\ndeprecate Command::cargo_bin() in favor of escargot crate.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-01-05T23:59:58+08:00",
          "tree_id": "adadf4e90aa91cf9a1f39b8fc73c77776f7d51c7",
          "url": "https://github.com/hydai/lineguard/commit/d6cc99b85831992da740ec35a2b85699f161b211"
        },
        "date": 1767628872109,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001897237027675763,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005906066213913046,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05766723399555556,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.061295674179999995,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07775337327333331,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "65d7d8b4b4d8959414260280d1a9c14d0b44c302",
          "message": "ci(deps): bump actions/checkout from 5 to 6 (#55)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 5 to 6.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-06T00:14:08+08:00",
          "tree_id": "2944fe1bf10795465d87b7384e62930b0dc1640d",
          "url": "https://github.com/hydai/lineguard/commit/65d7d8b4b4d8959414260280d1a9c14d0b44c302"
        },
        "date": 1767629715758,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018944464567796574,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00589227654424779,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05643472695999999,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06236930963636364,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07814480551282052,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb5d60791cf6db5d1588b7cc8ccb1d229721e1d3",
          "message": "ci(deps): bump actions/cache from 4 to 5 (#56)\n\nBumps [actions/cache](https://github.com/actions/cache) from 4 to 5.\n- [Release notes](https://github.com/actions/cache/releases)\n- [Changelog](https://github.com/actions/cache/blob/main/RELEASES.md)\n- [Commits](https://github.com/actions/cache/compare/v4...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/cache\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-06T00:18:01+08:00",
          "tree_id": "aa25e4b02a51fa701f4ccb97d9db62fc8aae12cb",
          "url": "https://github.com/hydai/lineguard/commit/bb5d60791cf6db5d1588b7cc8ccb1d229721e1d3"
        },
        "date": 1767629943044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0013999153268750009,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006156172042666666,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05739225010792453,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06014110820153846,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07569896640216218,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6542c13f28472b3b03f486901d541e55aa9d52e4",
          "message": "chore(deps): bump assert_cmd from 2.0 to 2.1.1 (#64)\n\n- Update assert_cmd dependency to 2.1.1\n- Replace deprecated Command::cargo_bin() with cargo_bin_cmd! macro\n- Replace deprecated cargo_bin() function with cargo_bin! macro\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-01-06T00:31:54+08:00",
          "tree_id": "a3a208dfd107b098707fda71d2c1392be24726d8",
          "url": "https://github.com/hydai/lineguard/commit/6542c13f28472b3b03f486901d541e55aa9d52e4"
        },
        "date": 1767630785827,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.00188661119730897,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005879706526710233,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05799146386222223,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06274943811999999,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07762692897333333,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1e4490f487c74f396215163d5e5c2cde744f29b",
          "message": "fix: normalize paths in is_ignored() to handle relative path prefixes (#62)\n\n- Normalize input paths by stripping ./ prefix and resolving .. components\n- Ensure consistent path matching regardless of how paths are specified\n- Use matches_path for filename-only patterns (safer than matches())\n- Add comprehensive tests for path normalization edge cases\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-01-06T05:54:52+08:00",
          "tree_id": "8ddab56e523f888689226a12b667c2e4e98f9bcd",
          "url": "https://github.com/hydai/lineguard/commit/b1e4490f487c74f396215163d5e5c2cde744f29b"
        },
        "date": 1767650165611,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0020755795441791017,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.007063242238190719,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06359540764666669,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06711587870608696,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08371199202864865,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7edbdef75f4c10e1b05d597ac39a37ec94774e61",
          "message": "chore(version): bump to v0.1.6 (#65)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-01-06T06:03:38+08:00",
          "tree_id": "ac75877f4ec055e080ae6b1088897f96f4e2865a",
          "url": "https://github.com/hydai/lineguard/commit/7edbdef75f4c10e1b05d597ac39a37ec94774e61"
        },
        "date": 1767650685830,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018900287232855926,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00598038264048998,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05691379754962963,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06324970248818182,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07849699285589745,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bff400918b5e4f1d480012bffc7ee84a80627e43",
          "message": "chore(deps): bump serde_json from 1.0.148 to 1.0.149 (#67)\n\nBumps [serde_json](https://github.com/serde-rs/json) from 1.0.148 to 1.0.149.\n- [Release notes](https://github.com/serde-rs/json/releases)\n- [Commits](https://github.com/serde-rs/json/compare/v1.0.148...v1.0.149)\n\n---\nupdated-dependencies:\n- dependency-name: serde_json\n  dependency-version: 1.0.149\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-25T15:04:00+08:00",
          "tree_id": "2f85888dffecf51784cff787dbf28f7c09393fb7",
          "url": "https://github.com/hydai/lineguard/commit/bff400918b5e4f1d480012bffc7ee84a80627e43"
        },
        "date": 1769324726533,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019032149821110117,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006134405662247194,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05825888469921568,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06498658766000001,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08116061079157896,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f390288c2d35373ee5f585d2978b90329d880a1",
          "message": "chore(deps): bump toml from 0.9.10+spec-1.1.0 to 0.9.11+spec-1.1.0 (#68)\n\nBumps [toml](https://github.com/toml-rs/toml) from 0.9.10+spec-1.1.0 to 0.9.11+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v0.9.10...toml-v0.9.11)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 0.9.11+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-25T15:13:43+08:00",
          "tree_id": "06bdaaf341c6b043936cce25d78350e0fd606ae7",
          "url": "https://github.com/hydai/lineguard/commit/2f390288c2d35373ee5f585d2978b90329d880a1"
        },
        "date": 1769325295734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019255215084495467,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006053494076651986,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058875019783333336,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06369027871111113,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07918732286666669,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c49fa3ac82eee8c3378a5978c38d669ae5ac5db0",
          "message": "chore(deps): bump thiserror from 2.0.17 to 2.0.18 (#70)\n\nBumps [thiserror](https://github.com/dtolnay/thiserror) from 2.0.17 to 2.0.18.\n- [Release notes](https://github.com/dtolnay/thiserror/releases)\n- [Commits](https://github.com/dtolnay/thiserror/compare/2.0.17...2.0.18)\n\n---\nupdated-dependencies:\n- dependency-name: thiserror\n  dependency-version: 2.0.18\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-25T15:20:58+08:00",
          "tree_id": "43023b0a49baf0b416a04f0e131ca27b4a334035",
          "url": "https://github.com/hydai/lineguard/commit/c49fa3ac82eee8c3378a5978c38d669ae5ac5db0"
        },
        "date": 1769325738746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019064853200000012,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005997216349844101,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.056744109605185195,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06239009592,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07880199930461541,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "303de2c3b4b6ebe4b69247178def6e234d123e05",
          "message": "chore(deps): bump clap from 4.5.54 to 4.5.56 (#71)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.5.54 to 4.5.56.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.5.54...clap_complete-v4.5.56)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.5.56\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-02T08:43:17+08:00",
          "tree_id": "3f1fa8c18114914279079a4637fb1b33a972a666",
          "url": "https://github.com/hydai/lineguard/commit/303de2c3b4b6ebe4b69247178def6e234d123e05"
        },
        "date": 1769993060719,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018958683657544536,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005808041202993494,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.055934019507272725,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06035231014956521,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07654192183555558,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd4fc47ee2869562e8b1fe97302b69bee739dcde",
          "message": "chore: update dependencies (#75)\n\nCo-authored-by: hydai <2776756+hydai@users.noreply.github.com>",
          "timestamp": "2026-02-09T13:24:53+08:00",
          "tree_id": "71ff3055b78ac02f6a288a17dd521ac6837ac25c",
          "url": "https://github.com/hydai/lineguard/commit/cd4fc47ee2869562e8b1fe97302b69bee739dcde"
        },
        "date": 1770614763243,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018834394211490427,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006127859711363634,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.059021424714893626,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06447867888163264,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08090376174285714,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "caed732a983e7592acf8b128ecbe3940a872fd17",
          "message": "chore(deps): bump clap from 4.5.56 to 4.5.57 (#72)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.5.56 to 4.5.57.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.5.56...clap_complete-v4.5.57)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.5.57\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-09T14:10:43+08:00",
          "tree_id": "63241ded97663f58664f765196ff0b6ff39b6c29",
          "url": "https://github.com/hydai/lineguard/commit/caed732a983e7592acf8b128ecbe3940a872fd17"
        },
        "date": 1770617512383,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002006541948962353,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006157034712885902,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05525403520105264,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.05934617718384617,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07950679536333335,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a9efacf9b2ea4a29caebfc61c5056ac3318f481",
          "message": "chore(deps): bump anyhow from 1.0.100 to 1.0.101 (#73)\n\nBumps [anyhow](https://github.com/dtolnay/anyhow) from 1.0.100 to 1.0.101.\n- [Release notes](https://github.com/dtolnay/anyhow/releases)\n- [Commits](https://github.com/dtolnay/anyhow/compare/1.0.100...1.0.101)\n\n---\nupdated-dependencies:\n- dependency-name: anyhow\n  dependency-version: 1.0.101\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-09T14:16:27+08:00",
          "tree_id": "171647ee1b84d76a87edc3a39300d649876df91c",
          "url": "https://github.com/hydai/lineguard/commit/8a9efacf9b2ea4a29caebfc61c5056ac3318f481"
        },
        "date": 1770617855374,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0013683510858172796,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006170715645531915,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05728354378666667,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0599680947082353,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07359356914564104,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3c3b6ca51d616e52296d24cb5428a57712378a78",
          "message": "chore: prepare release 0.1.7 (#74)\n\nCo-authored-by: GitHub Actions <[email protected]>",
          "timestamp": "2026-02-09T14:26:09+08:00",
          "tree_id": "5308ca61586b78c4e79ad28fd101a1df32916dce",
          "url": "https://github.com/hydai/lineguard/commit/3c3b6ca51d616e52296d24cb5428a57712378a78"
        },
        "date": 1770618430516,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018695710028514049,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006196025652128147,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.059081111441960786,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06387684032048781,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08216365735578947,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76a33205065ee4fdbf06eb91c248c1fe5cf89ccd",
          "message": "chore: update dependencies (#82)\n\nCo-authored-by: hydai <2776756+hydai@users.noreply.github.com>",
          "timestamp": "2026-02-16T10:52:36+08:00",
          "tree_id": "12d1b989b00087604926cd82366a830ff9e70e7b",
          "url": "https://github.com/hydai/lineguard/commit/76a33205065ee4fdbf06eb91c248c1fe5cf89ccd"
        },
        "date": 1771210428117,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002090724276660483,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0066999745488249395,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.0606442208626087,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07415107421157895,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08253827712545457,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee533bf06241b174bc3c5b66df120903066eee7e",
          "message": "chore(deps): bump indicatif from 0.18.3 to 0.18.4 (#80)\n\nBumps [indicatif](https://github.com/console-rs/indicatif) from 0.18.3 to 0.18.4.\n- [Release notes](https://github.com/console-rs/indicatif/releases)\n- [Commits](https://github.com/console-rs/indicatif/compare/0.18.3...0.18.4)\n\n---\nupdated-dependencies:\n- dependency-name: indicatif\n  dependency-version: 0.18.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-16T11:06:41+08:00",
          "tree_id": "f1024f923099059d8897d7a50bae405db02e7d39",
          "url": "https://github.com/hydai/lineguard/commit/ee533bf06241b174bc3c5b66df120903066eee7e"
        },
        "date": 1771211285498,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0020973203495289854,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00638935468713615,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05887154206615386,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07528180536102563,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08269625602303031,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f718c5adee718e5d20eb84cf67af2eef921ca9fa",
          "message": "chore(deps): bump clap from 4.5.58 to 4.5.60 (#83)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.5.58 to 4.5.60.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.5.58...clap_complete-v4.5.60)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.5.60\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-23T10:17:13+08:00",
          "tree_id": "26ee1b94ae8206932aca8c507d65300ced80c88d",
          "url": "https://github.com/hydai/lineguard/commit/f718c5adee718e5d20eb84cf67af2eef921ca9fa"
        },
        "date": 1771813101855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019171839330150247,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005889998823369805,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05691793935481481,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06072761948186047,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0781339485271795,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48da0edffc81fa3b983319140e2481c3f07b42a2",
          "message": "chore(deps): bump toml from 1.0.1+spec-1.1.0 to 1.0.3+spec-1.1.0 (#84)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.0.1+spec-1.1.0 to 1.0.3+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.0.1...toml-v1.0.3)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.0.3+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-23T10:22:54+08:00",
          "tree_id": "658a96c856b9fd8fc84f61612420d0f8ccf2dcaa",
          "url": "https://github.com/hydai/lineguard/commit/48da0edffc81fa3b983319140e2481c3f07b42a2"
        },
        "date": 1771813445626,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019481637056250013,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006161639716470585,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.059306600298490574,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06471261850249999,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08062328346941176,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "550f783daa4eaa04342566c9fa1cf97798ec5692",
          "message": "chore(deps): bump anyhow from 1.0.101 to 1.0.102 (#85)\n\nBumps [anyhow](https://github.com/dtolnay/anyhow) from 1.0.101 to 1.0.102.\n- [Release notes](https://github.com/dtolnay/anyhow/releases)\n- [Commits](https://github.com/dtolnay/anyhow/compare/1.0.101...1.0.102)\n\n---\nupdated-dependencies:\n- dependency-name: anyhow\n  dependency-version: 1.0.102\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-23T10:24:53+08:00",
          "tree_id": "28864338394fb035841319d2854f7499dbcf0023",
          "url": "https://github.com/hydai/lineguard/commit/550f783daa4eaa04342566c9fa1cf97798ec5692"
        },
        "date": 1771813563386,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001894544516638659,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005807463374466231,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.056570105010909096,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06175648477999998,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07907843390974358,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f53ed9f1f142244454a4f53d2f62bd4195ad239",
          "message": "chore(deps): bump tempfile from 3.25.0 to 3.26.0 (#88)\n\nBumps [tempfile](https://github.com/Stebalien/tempfile) from 3.25.0 to 3.26.0.\n- [Changelog](https://github.com/Stebalien/tempfile/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/Stebalien/tempfile/commits/v3.26.0)\n\n---\nupdated-dependencies:\n- dependency-name: tempfile\n  dependency-version: 3.26.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-02T10:26:34+08:00",
          "tree_id": "0b122b43efb32e11fb9c90699bb78e8d9c4f478e",
          "url": "https://github.com/hydai/lineguard/commit/1f53ed9f1f142244454a4f53d2f62bd4195ad239"
        },
        "date": 1772418466302,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0020615019056353582,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005993376374054056,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05520681293818182,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07083997653951218,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07901635329222224,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85133f87618be6814b9c345dd8681d00e45b1628",
          "message": "chore(deps): bump toml from 1.0.3+spec-1.1.0 to 1.0.6+spec-1.1.0 (#90)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.0.3+spec-1.1.0 to 1.0.6+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.0.3...toml-v1.0.6)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.0.6+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-10T07:56:31+08:00",
          "tree_id": "7659cd7537807c64fb630703386546c36f1cfcda",
          "url": "https://github.com/hydai/lineguard/commit/85133f87618be6814b9c345dd8681d00e45b1628"
        },
        "date": 1773100666274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002087657934902363,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005953027042222228,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05465687682000001,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06942475639560976,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07816668283666665,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98d70576d472f90812e9edd93b13a18a98b646d1",
          "message": "chore: update dependencies (#94)\n\nCo-authored-by: hydai <2776756+hydai@users.noreply.github.com>",
          "timestamp": "2026-03-16T14:20:14+08:00",
          "tree_id": "36e7913ba163d09ac80067575700c3f5501d0f48",
          "url": "https://github.com/hydai/lineguard/commit/98d70576d472f90812e9edd93b13a18a98b646d1"
        },
        "date": 1773642086674,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0020917756306161137,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00610446623115384,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.056179101574814816,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07182043593500002,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07934248053777782,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80bd7c3800c9e6307b731ad24f016c550b569821",
          "message": "chore(deps): bump toml from 1.0.6+spec-1.1.0 to 1.0.7+spec-1.1.0 (#95)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.0.6+spec-1.1.0 to 1.0.7+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.0.6...toml-v1.0.7)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.0.7+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-23T17:09:41+08:00",
          "tree_id": "bfb1ac94c5e4dc5fc8adab38131be91b928b75d5",
          "url": "https://github.com/hydai/lineguard/commit/80bd7c3800c9e6307b731ad24f016c550b569821"
        },
        "date": 1774257052602,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002055074284087299,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006012739752599122,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.055691669274545455,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07024763507217392,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07826886182000001,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a9e971e56edd981c14a0ab1577a9f44594afb1f",
          "message": "ci(deps): bump actions/configure-pages from 5 to 6 (#98)",
          "timestamp": "2026-03-30T16:04:43+09:00",
          "tree_id": "3ddcda90c65652d5002e1f476d85e73a5854ea52",
          "url": "https://github.com/hydai/lineguard/commit/2a9e971e56edd981c14a0ab1577a9f44594afb1f"
        },
        "date": 1774854379317,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018812594290756272,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005860634032933619,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05616639546142858,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07558838033512195,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07788949311499997,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aec4591d512d25f8e67e6d69c51bd5e205432823",
          "message": "chore(deps): bump toml from 1.1.0+spec-1.1.0 to 1.1.2+spec-1.1.0 (#100)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.1.0+spec-1.1.0 to 1.1.2+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.1.0...toml-v1.1.2)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.1.2+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-06T23:25:52+08:00",
          "tree_id": "63216711b1f1d03798f2e24cef03a6832e2f5028",
          "url": "https://github.com/hydai/lineguard/commit/aec4591d512d25f8e67e6d69c51bd5e205432823"
        },
        "date": 1775489214253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001420385427586205,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006501069939243494,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05730997580833333,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07479029975116282,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07620616001891892,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8fea83251324b73457a071c5809d97e189d2c026",
          "message": "ci(deps): bump actions/github-script from 8 to 9 (#101)\n\nBumps [actions/github-script](https://github.com/actions/github-script) from 8 to 9.\n- [Release notes](https://github.com/actions/github-script/releases)\n- [Commits](https://github.com/actions/github-script/compare/v8...v9)\n\n---\nupdated-dependencies:\n- dependency-name: actions/github-script\n  dependency-version: '9'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-13T22:26:50+08:00",
          "tree_id": "ef992fd33e1e5ccdabd76fbad7b142685650fd05",
          "url": "https://github.com/hydai/lineguard/commit/8fea83251324b73457a071c5809d97e189d2c026"
        },
        "date": 1776090488285,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0024540179587500027,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00754224742072289,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06017975447404255,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06414678845153844,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07978739086857142,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fce1bdd5593d4ba9cd252b910afae0a3a80ff863",
          "message": "chore: update dependencies (#102)\n\nCo-authored-by: hydai <2776756+hydai@users.noreply.github.com>",
          "timestamp": "2026-04-21T15:11:33+08:00",
          "tree_id": "773fbacaff5d563be3f464f022dc078ffe8a9760",
          "url": "https://github.com/hydai/lineguard/commit/fce1bdd5593d4ba9cd252b910afae0a3a80ff863"
        },
        "date": 1776755563241,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018853200285383997,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005917360346266094,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.055526332723636364,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.058605935677391315,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.077187233085,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34a46453c8cb89c4472a2306bd0638e5e2746c85",
          "message": "chore(deps): bump clap from 4.6.0 to 4.6.1 (#103)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.6.0 to 4.6.1.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.6.0...clap_complete-v4.6.1)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-27T23:36:29+08:00",
          "tree_id": "1bbb1d6388ab784a31c593b4d260330cd2ff8945",
          "url": "https://github.com/hydai/lineguard/commit/34a46453c8cb89c4472a2306bd0638e5e2746c85"
        },
        "date": 1777304266329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019859464856212517,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0063942130367772515,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058073173382222225,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0628125382087805,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07938682716,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c3ca3f9fea922d6663cabda6c1ff610bab4c46e",
          "message": "chore: update dependencies (#105)\n\nCo-authored-by: hydai <2776756+hydai@users.noreply.github.com>",
          "timestamp": "2026-05-18T22:50:46+08:00",
          "tree_id": "5aa865cf1dc82642430de988c68f2c8b926292e9",
          "url": "https://github.com/hydai/lineguard/commit/4c3ca3f9fea922d6663cabda6c1ff610bab4c46e"
        },
        "date": 1779115946045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0015153249695646154,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00452717940166667,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.03998542804,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.056728597986122474,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.05823598683384615,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46a4306416f843d7f1192962e46eb7f0a0a1d062",
          "message": "chore(deps): bump serde_json from 1.0.149 to 1.0.150 (#106)\n\nBumps [serde_json](https://github.com/serde-rs/json) from 1.0.149 to 1.0.150.\n- [Release notes](https://github.com/serde-rs/json/releases)\n- [Commits](https://github.com/serde-rs/json/compare/v1.0.149...v1.0.150)\n\n---\nupdated-dependencies:\n- dependency-name: serde_json\n  dependency-version: 1.0.150\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-27T17:35:01+08:00",
          "tree_id": "6737a94adc0710db0c3460f3c40bab8abcaa6806",
          "url": "https://github.com/hydai/lineguard/commit/46a4306416f843d7f1192962e46eb7f0a0a1d062"
        },
        "date": 1779874572805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019451358793673127,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006042368073554087,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05398859918137931,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06766162212749999,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07491786965621623,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb214a26365a78b02e38718a8f133cae2d22e850",
          "message": "ci(deps): bump actions/checkout from 6 to 7 (#108)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-22T15:22:15+08:00",
          "tree_id": "e07f1ffb11f5144132c0a7d8ebfa83c6882fc574",
          "url": "https://github.com/hydai/lineguard/commit/eb214a26365a78b02e38718a8f133cae2d22e850"
        },
        "date": 1782112997187,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019396238004421766,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006333555599445728,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05466931426,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06154307136878048,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07836635899500001,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e5015815888369f8d2fcd013cbbc02a972f8678",
          "message": "chore(deps): bump anyhow from 1.0.102 to 1.0.103 (#110)\n\nBumps [anyhow](https://github.com/dtolnay/anyhow) from 1.0.102 to 1.0.103.\n- [Release notes](https://github.com/dtolnay/anyhow/releases)\n- [Commits](https://github.com/dtolnay/anyhow/compare/1.0.102...1.0.103)\n\n---\nupdated-dependencies:\n- dependency-name: anyhow\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-29T15:06:22+08:00",
          "tree_id": "93839e7c0c6ca829bf041989b489290b30992846",
          "url": "https://github.com/hydai/lineguard/commit/7e5015815888369f8d2fcd013cbbc02a972f8678"
        },
        "date": 1782716858667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019476644514285716,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006153825078198193,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05571969188,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06201598691773584,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07614865490777777,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b11653591795d717cc6f69248ba88f69511989cc",
          "message": "chore(deps): bump indicatif from 0.18.4 to 0.18.6 (#111)\n\nBumps [indicatif](https://github.com/console-rs/indicatif) from 0.18.4 to 0.18.6.\n- [Release notes](https://github.com/console-rs/indicatif/releases)\n- [Commits](https://github.com/console-rs/indicatif/compare/0.18.4...0.18.6)\n\n---\nupdated-dependencies:\n- dependency-name: indicatif\n  dependency-version: 0.18.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-08T00:13:26+08:00",
          "tree_id": "01af404b85ad28921a6bbac05860ba391554ad32",
          "url": "https://github.com/hydai/lineguard/commit/b11653591795d717cc6f69248ba88f69511989cc"
        },
        "date": 1783440878569,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019174195718235823,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005885414111973971,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05594540295061225,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06217447415584905,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07796419304162164,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98f10d60af85db43b1cc8804468683f25060ba90",
          "message": "chore: update dependencies (#117)\n\n* fix(tests): allow dead_code on OutputCapture::new\n\nNewer rustc dead-code analysis flags OutputCapture::new as unused\nsince its only caller is the equally unused Default impl, breaking\ncargo clippy -D warnings.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* chore: update dependencies\n\nUpdate Cargo.lock to latest compatible versions, including anyhow\n1.0.104, clap 4.6.3, serde 1.0.229, serde_json 1.0.151, thiserror\n2.0.19, and toml 1.1.3. No Cargo.toml changes needed.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* refactor(tests): use module-level allow(dead_code) in test_utils\n\nReplace scattered per-item #[allow(dead_code)] attributes with a\nsingle module-level #![allow(dead_code)], as suggested in review.\nThese shared helpers are compiled per integration test binary, so\nunused-helper warnings are expected.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-07-21T00:30:49+08:00",
          "tree_id": "ad587e43f0c70c59173981eaa35ded140379ea25",
          "url": "https://github.com/hydai/lineguard/commit/98f10d60af85db43b1cc8804468683f25060ba90"
        },
        "date": 1784565117990,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001903989280139614,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006160232553793103,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05824784557636362,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.07848020625428573,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0802854694257143,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38bf9b7be85746c1e643752a85128530450af459",
          "message": "chore(deps): bump glob from 0.3.3 to 0.3.4 (#118)\n\nBumps [glob](https://github.com/rust-lang/glob) from 0.3.3 to 0.3.4.\n- [Release notes](https://github.com/rust-lang/glob/releases)\n- [Changelog](https://github.com/rust-lang/glob/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/rust-lang/glob/compare/v0.3.3...v0.3.4)\n\n---\nupdated-dependencies:\n- dependency-name: glob\n  dependency-version: 0.3.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T15:00:57+08:00",
          "tree_id": "9b70718521966f074eb90a0c546febc43306ef7a",
          "url": "https://github.com/hydai/lineguard/commit/38bf9b7be85746c1e643752a85128530450af459"
        },
        "date": 1785135723645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018837764948648678,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00613099267545455,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05894310270075471,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06342885994818181,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07970868195894737,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ede836d6a1cd46d37de90d22c7ef0ac564013c56",
          "message": "chore(deps): bump clap from 4.6.3 to 4.6.4 (#119)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.6.3 to 4.6.4.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.6.3...clap_complete-v4.6.4)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.6.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-27T15:06:38+08:00",
          "tree_id": "587afa42684583dc2e3f96004c2c6cffc96c6e8d",
          "url": "https://github.com/hydai/lineguard/commit/ede836d6a1cd46d37de90d22c7ef0ac564013c56"
        },
        "date": 1785136069397,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019434677963120546,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00628456571122172,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05832619053918368,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06289027913102042,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07869583873384614,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8653b4f6257438fa666de84788f3e3a1200eed4",
          "message": "chore(deps): bump toml from 1.1.3+spec-1.1.0 to 1.1.4+spec-1.1.0 (#120)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.1.3+spec-1.1.0 to 1.1.4+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.1.3...toml-v1.1.4)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.1.4+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-06T03:13:54+08:00",
          "tree_id": "62b1d6dfbcbd49573c52a3d38884734ea91012e0",
          "url": "https://github.com/hydai/lineguard/commit/a8653b4f6257438fa666de84788f3e3a1200eed4"
        },
        "date": 1785957304217,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0020344137152158255,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006338234626978919,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05567679528156863,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.059484461783076946,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08019409049888891,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c981d2bf54ccc3d26fa85f1f6917ffa7b97f569",
          "message": "chore(deps): bump clap from 4.6.4 to 4.6.6 (#121)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.6.4 to 4.6.6.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.6.4...clap_complete-v4.6.6)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.6.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-11T01:49:13+08:00",
          "tree_id": "6f61a1e1f1aa4941080e0a30a27f19eb4ab52b70",
          "url": "https://github.com/hydai/lineguard/commit/1c981d2bf54ccc3d26fa85f1f6917ffa7b97f569"
        },
        "date": 1786384218202,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0015662095636995827,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.004622107465217392,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.0403707991868421,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.044430386142857145,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.05960759957234046,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77ab8ef76d55228319c22b873b3082a2738b02ae",
          "message": "chore(deps): bump thiserror from 2.0.19 to 2.0.20 (#122)\n\nBumps [thiserror](https://github.com/dtolnay/thiserror) from 2.0.19 to 2.0.20.\n- [Release notes](https://github.com/dtolnay/thiserror/releases)\n- [Commits](https://github.com/dtolnay/thiserror/compare/2.0.19...2.0.20)\n\n---\nupdated-dependencies:\n- dependency-name: thiserror\n  dependency-version: 2.0.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-18T16:22:10+08:00",
          "tree_id": "1a8b4d611f3aa17ba7f80a95d3b19cacd0ffd940",
          "url": "https://github.com/hydai/lineguard/commit/77ab8ef76d55228319c22b873b3082a2738b02ae"
        },
        "date": 1787041433183,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019965139802749776,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006169398402171947,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05408940108769229,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.05707801506431372,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07638014095500001,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cd7a74fe940e286aa1ad84cf8a3d1809b46c672",
          "message": "fix(deps): update dependencies to address RUSTSEC-2026-0204 (#124)\n\nUpdate Cargo.lock to the latest compatible versions. Relative to the\nv0.1.7 release lockfile, the dependency set now clears two RustSec\nfindings that are statically linked into the prebuilt binaries:\n\n- RUSTSEC-2026-0204: crossbeam-epoch 0.9.18 -> 0.9.21 (via rayon)\n- RUSTSEC-2026-0190: anyhow 1.0.101 -> 1.0.104 (unsound downcast_mut)\n\nNeither code path is reachable from lineguard, so this is release\nhygiene rather than an exploitable issue. Marked as a fix so that a\npatch release is cut with the updated dependencies. No Cargo.toml\nchanges needed; all direct dependencies already allow the latest\nreleases.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T20:38:02+08:00",
          "tree_id": "1a6820b4723e761d07bc5743029bc343b1b41f2d",
          "url": "https://github.com/hydai/lineguard/commit/0cd7a74fe940e286aa1ad84cf8a3d1809b46c672"
        },
        "date": 1788784758211,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019756806024354263,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006177467548095237,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.054457387675384626,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.058725164380754716,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07835493897666665,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af638e4a6aea3f405cf87b2f3580dc2f6b403949",
          "message": "chore: prepare release 0.1.8 (#125)\n\nCo-authored-by: GitHub Actions <[email protected]>",
          "timestamp": "2026-09-07T20:40:18+08:00",
          "tree_id": "86a883d3df5cb9a6b13ce881517ff9ceba818938",
          "url": "https://github.com/hydai/lineguard/commit/af638e4a6aea3f405cf87b2f3580dc2f6b403949"
        },
        "date": 1788784891645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019020096069346708,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006084340847853878,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.056385870405185175,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.062226097077142876,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07969994859142857,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97c661f3e85d3275f1f4d0159f32b6472e5ed374",
          "message": "chore(deps): remove unused thiserror and gag dependencies (#127)\n\nNothing in src/ uses thiserror (errors are built with anyhow), and no\ntest uses gag; it was only mentioned in a comment of a test helper.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T21:17:27+08:00",
          "tree_id": "96ff48b9ce8c945f277732bfcece82e1e1478e7f",
          "url": "https://github.com/hydai/lineguard/commit/97c661f3e85d3275f1f4d0159f32b6472e5ed374"
        },
        "date": 1788787120038,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0018728883929411781,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00616895063977827,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058226581974782594,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06258479227333334,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07913626685578952,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4107a6463d46461767dafa5276bd626031cd21b",
          "message": "ci: drop the no-op --no-default-features build from the size check (#133)\n\nThe crate defines no features, so the second build produced the same\nbinary as the first and only cost CI time.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T21:19:25+08:00",
          "tree_id": "4c7e116ce3901fd36cd538cf2a50cdd570a5a871",
          "url": "https://github.com/hydai/lineguard/commit/e4107a6463d46461767dafa5276bd626031cd21b"
        },
        "date": 1788787237344,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.00199448767298338,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006187126800368658,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05445060390206899,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.05871805248230767,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07663892842888889,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2afbd48aeae63ffe103dd31cb9cf2afb152d7ff6",
          "message": "fix: detect multiple trailing newlines in CRLF files (#130)\n\nThe newline check only looked for \"\\n\\n\" at the end of the content, so\na Windows-style file ending in \"\\r\\n\\r\\n\" passed even though it ends\nwith a blank line. The check now strips one line ending (\"\\n\" or\n\"\\r\\n\") and reports MultipleNewlines when another one precedes it,\nwhich also covers a mixed \"\\n\\r\\n\" tail.\n\nThe streaming path for files over 10MB reads the last four bytes and\nruns the same byte-level check instead of its own two-byte comparison,\nso both paths agree.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T21:50:39+08:00",
          "tree_id": "2e9952c018f273718988056f39f3467e05d3e863",
          "url": "https://github.com/hydai/lineguard/commit/2afbd48aeae63ffe103dd31cb9cf2afb152d7ff6"
        },
        "date": 1788789112979,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001903245851960463,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006073802859285714,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.057090270705185166,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06229728656054053,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07990748150571432,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f01ab80397d4012895fe81709d00bb8804324ce8",
          "message": "refactor!: remove unused checker traits and test builders (#129)\n\n* refactor!: remove unused checker traits and test builders\n\nLineChecker and ContentChecker had no implementors apart from a mock in\ntheir own tests; CheckerCore and FileChecker never used them.\nTestScenario, TestIssue, TestResult and the fixtures constants had no\nusers outside their own tests, and TestResult was never constructed.\nThe MockMetadata alias was kept \"for backward compatibility\" but nothing\nreferenced it.\n\nBREAKING CHANGE: the `lineguard::checker::LineChecker` and\n`lineguard::checker::ContentChecker` traits are removed from the public\nAPI. Nothing in the library accepted or returned them, so an implementor\ngained nothing from them; define your own trait if you relied on the\nnames.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs: replace leftover LineLint name in testing module comments\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T22:04:20+08:00",
          "tree_id": "851d2b719e82b334c9559a72ca6c36b881b10d49",
          "url": "https://github.com/hydai/lineguard/commit/f01ab80397d4012895fe81709d00bb8804324ce8"
        },
        "date": 1788789929722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001534003777227723,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.004655442679577464,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.04171578452631578,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.04476734866666667,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.06067737416666668,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "048951ab8f2b3e85808c405eb390a45ab9158a41",
          "message": "fix: preserve CRLF line endings when fixing files (#131)\n\n* fix: preserve CRLF line endings when fixing files\n\nBoth fixer paths rebuilt the file with \"\\n\": the in-memory path split\non lines() and rejoined with \"\\n\", so fixing trailing spaces turned a\nCRLF file into an LF file, and fixing a missing final newline appended\n\"\\n\" to an otherwise CRLF file. The streaming path did the same and,\nin addition, collected every line in memory before writing.\n\nLines now keep whatever ending they had. Fixing the final newline only\nremoves trailing blank lines, keeps the ending the last remaining line\nalready had, and adds the first line's ending only when that line has\nnone (\"\\n\" for a file without any line ending). The streaming path\nwrites each line as it is read, remembers only the byte offset where a\nrun of blank lines starts, and truncates the output at that offset when\nthe run reaches the end of the file, so it needs no per-line memory.\nfix_newline_ending also stops trimming trailing spaces, which is the\ntrailing-space fixer's job and was applied even when that check was\ndisabled.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* test: cover --fix on a CRLF file with a trailing blank line end to end\n\nNeeds both the CRLF-aware detection (already on master) and the\nline-ending-preserving fixer; on master alone the file came back as\n\"a\\r\\nb\\n\".\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T22:19:25+08:00",
          "tree_id": "78ef7d941fe50370e983802a34eb02798b69c995",
          "url": "https://github.com/hydai/lineguard/commit/048951ab8f2b3e85808c405eb390a45ab9158a41"
        },
        "date": 1788790834876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.001986031677497766,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006142367849614516,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05438031084842107,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.05803690544078432,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0787717317431579,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "752e158f785c0cb8b228318e1c9bb45ee899de5d",
          "message": "chore: prepare release 0.2.0 (#140)\n\nCo-authored-by: GitHub Actions <[email protected]>",
          "timestamp": "2026-09-07T22:40:07+08:00",
          "tree_id": "52ae9beabf77e90b686309cf912b6bc3d7663393",
          "url": "https://github.com/hydai/lineguard/commit/752e158f785c0cb8b228318e1c9bb45ee899de5d"
        },
        "date": 1788792066233,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0013167378729340598,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.003231634804771574,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.026508150162592607,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.028665045803870977,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.03747102604839506,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d90536529a9e4ed3328e4a2d84b2cd1c01317451",
          "message": "feat: respect .gitignore by default when scanning directories (#143)\n\n* feat: respect .gitignore by default when scanning directories\n\nDirectory discovery now uses the ignore crate: inside a git repository,\n.gitignore files (including nested ones and parent directories),\n.git/info/exclude and the .git directory itself are skipped by default.\n\n- Add --no-gitignore CLI flag and respect_gitignore config option\n  (default: true) to opt out\n- Explicitly named files, glob patterns and --stdin paths are never\n  gitignore-filtered\n- Global gitignore is intentionally not read to keep results\n  machine-independent; outside a git repository .gitignore has no effect\n- Filename-only --ignore patterns now match any path component, so\n  --ignore target also excludes files under absolute discovered paths\n\nCloses #142\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix: prune ignored directories during traversal and lock gitignore contract with tests\n\nAddress review feedback on #143:\n\n- Custom --ignore patterns (and .git) now prune directory traversal via\n  filter_entry instead of post-filtering walked files, so lineguard no\n  longer stats every file in, or reports traversal errors from, ignored\n  subtrees\n- Add regression tests for parent-directory .gitignore, .git/info/exclude,\n  and global gitignore staying unread (machine-independent results)\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* test: lock explicit scan-root behavior and clarify gitignore docs\n\nAn explicitly passed scan root is honored even if it is .git or a\ngitignored directory, mirroring how explicitly named files bypass\ngitignore filtering; only .git directories encountered during traversal\nare skipped. Lock both cases with regression tests and reword the docs\nto describe traversal-time skipping precisely.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* refactor: make explicit-root passthrough in directory filter self-evident\n\nignore's walker never applies filter_entry to the depth-0 root\n(skip_entry short-circuits at depth 0), which\ntest_explicit_git_dir_root_is_scanned already locks. Spell the\nguarantee out in the filter itself so the behavior no longer relies\non crate internals.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-09-10T01:34:01+08:00",
          "tree_id": "da1910ddfd805cf5c4dc28d96ace661db1f373ee",
          "url": "https://github.com/hydai/lineguard/commit/d90536529a9e4ed3328e4a2d84b2cd1c01317451"
        },
        "date": 1788975325152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0021658703005524903,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006387166415081206,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058148118352830194,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06346298109999998,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0803381938736842,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4545b256db761fe18e55e9c0a44ad07f806add42",
          "message": "chore: prepare release 0.2.1 (#144)\n\nCo-authored-by: GitHub Actions <[email protected]>",
          "timestamp": "2026-09-10T01:38:20+08:00",
          "tree_id": "0bd5a641290d4cfbdcdd57a556bf9be5e1094ba5",
          "url": "https://github.com/hydai/lineguard/commit/4545b256db761fe18e55e9c0a44ad07f806add42"
        },
        "date": 1788975581751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0022769486602484492,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006168835677880192,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05284048083333335,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.05677776367755103,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.075602445625,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3296c2310e4373a53fe66816227334bf41e1aefc",
          "message": "chore(deps): bump toml from 1.1.5+spec-1.1.0 to 1.1.6+spec-1.1.0 (#145)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.1.5+spec-1.1.0 to 1.1.6+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.1.5...toml-v1.1.6)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.1.6+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-14T19:44:06+08:00",
          "tree_id": "412f1e4d75c558d9380605db86bf3e0d783a0d01",
          "url": "https://github.com/hydai/lineguard/commit/3296c2310e4373a53fe66816227334bf41e1aefc"
        },
        "date": 1789386331508,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002161486678691586,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006510031901646488,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.05981168823777778,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06554287905545456,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08296367478777779,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ad338a8a3195e1e050ed77d0b28cd0fd218ed58",
          "message": "chore(deps): bump clap from 4.6.6 to 4.6.7 (#146)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.6.6 to 4.6.7.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.6.6...clap_complete-v4.6.7)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.6.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-29T02:25:52+08:00",
          "tree_id": "fd0b5855ee2f6432aceade13aa1481b12569130f",
          "url": "https://github.com/hydai/lineguard/commit/2ad338a8a3195e1e050ed77d0b28cd0fd218ed58"
        },
        "date": 1790620027861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0017572497620921145,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.004830963181071429,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.04140881927376625,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0449964912164706,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.05988262524833335,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05d8c09f3b47013bb11686017db388e429b214f7",
          "message": "chore(deps): bump toml from 1.1.6+spec-1.1.0 to 1.1.8+spec-1.1.0 (#148)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.1.6+spec-1.1.0 to 1.1.8+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.1.6...toml-v1.1.8)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.1.8+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T03:08:23+08:00",
          "tree_id": "cd3f713cd317c2424162d5cccb8518d3310b8659",
          "url": "https://github.com/hydai/lineguard/commit/05d8c09f3b47013bb11686017db388e429b214f7"
        },
        "date": 1793041781041,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002114206246740541,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.005930734635833339,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.052942137302962954,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.05686584682936171,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07375305005794872,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cc669aab57a74150299aad390754b5b5ad2e53e",
          "message": "chore(deps): bump serde_json from 1.0.151 to 1.0.154 (#149)\n\nBumps [serde_json](https://github.com/serde-rs/json) from 1.0.151 to 1.0.154.\n- [Release notes](https://github.com/serde-rs/json/releases)\n- [Commits](https://github.com/serde-rs/json/compare/v1.0.151...v1.0.154)\n\n---\nupdated-dependencies:\n- dependency-name: serde_json\n  dependency-version: 1.0.154\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-27T03:08:54+08:00",
          "tree_id": "7dd91be258303725a1fd2d299045029e3561405d",
          "url": "https://github.com/hydai/lineguard/commit/4cc669aab57a74150299aad390754b5b5ad2e53e"
        },
        "date": 1793041862216,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002168669040708294,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006496087097027705,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.058339468784999994,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0632383643232653,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0802002089247059,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b865d7bf6f6cbc91f9c8290614bf6c63eec99783",
          "message": "chore(deps): bump ignore from 0.4.33 to 0.4.34 (#150)\n\nBumps [ignore](https://github.com/BurntSushi/ripgrep) from 0.4.33 to 0.4.34.\n- [Release notes](https://github.com/BurntSushi/ripgrep/releases)\n- [Changelog](https://github.com/BurntSushi/ripgrep/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/BurntSushi/ripgrep/compare/ignore-0.4.33...ignore-0.4.34)\n\n---\nupdated-dependencies:\n- dependency-name: ignore\n  dependency-version: 0.4.34\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-06T22:55:07+08:00",
          "tree_id": "2ded815b7e8ace89db717e02960036f7a0bfce0d",
          "url": "https://github.com/hydai/lineguard/commit/b865d7bf6f6cbc91f9c8290614bf6c63eec99783"
        },
        "date": 1793976998961,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0022303850002357577,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006664512890784312,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06324675925142857,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06946409675142859,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08261660926333333,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3fd272e532bc96bdd2e7e33abcf0cb1ace74174",
          "message": "chore(deps): bump toml from 1.1.8+spec-1.1.0 to 1.2.0+spec-1.1.0 (#151)\n\nBumps [toml](https://github.com/toml-rs/toml) from 1.1.8+spec-1.1.0 to 1.2.0+spec-1.1.0.\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.1.8...toml-v1.2.0)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.2.0+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T21:57:24+08:00",
          "tree_id": "034512c217e450f013823ed212289eacaa1f1a92",
          "url": "https://github.com/hydai/lineguard/commit/d3fd272e532bc96bdd2e7e33abcf0cb1ace74174"
        },
        "date": 1794232727016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002111984511086143,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006071814617597911,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06068144861913045,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06664133035777776,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08020703435435901,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "z54981220@gmail.com",
            "name": "hydai",
            "username": "hydai"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f0bd0eedb1d2779765c8e8e515b5c78b142bb5a",
          "message": "fix(deps): update dependencies for .gitignore, symlink and config parsing fixes (#154)\n\nUpdate Cargo.lock to the latest compatible versions: anyhow 1.0.105,\nclap 4.6.9, ignore 0.4.35 and toml 1.2.2, plus 33 transitive updates.\nNo Cargo.toml changes needed.\n\nNo lineguard code has changed since v0.2.1, but these versions fix\nbehaviour that the v0.2.1 release binaries still ship:\n\n- ignore 0.4.35: an invalid UTF-8 line in an ignore file no longer\n  drops every rule after it\n- ignore 0.4.35 and walkdir 2.5.1: a symlink to an ancestor of the\n  scan root is reported as a loop instead of being followed outside\n  the root\n- toml_parser 1.1.6: a malformed .lineguardrc that overflowed the\n  stack now fails with a configuration error (exit code 4)\n\nMarked as a fix so that knope prepares a patch release carrying the\nupdated dependencies. rustix 1.1.6 also clears RUSTSEC-2026-0486,\nwhich only affects the tempfile dev-dependency.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T02:04:01+08:00",
          "tree_id": "58372893cecbe0ccceab74f590d74bc88f2c670e",
          "url": "https://github.com/hydai/lineguard/commit/2f0bd0eedb1d2779765c8e8e515b5c78b142bb5a"
        },
        "date": 1795457118447,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002131019596573559,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006237425248586385,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06128805333555557,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06544003542285716,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08116787978000001,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b70409d30be18def197471d4041e49b00c564335",
          "message": "chore: prepare release 0.2.2 (#155)\n\nCo-authored-by: GitHub Actions <[email protected]>",
          "timestamp": "2026-11-24T02:09:44+08:00",
          "tree_id": "b9013b4423081add173a136d055c47ac091b6bf1",
          "url": "https://github.com/hydai/lineguard/commit/b70409d30be18def197471d4041e49b00c564335"
        },
        "date": 1795457486325,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0022244734208713697,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006455055825498785,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06353019443918367,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06674101336888891,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.08135216866421055,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d45860b40997f58e20aa845c2c3827792ba8528",
          "message": "chore(deps): bump clap from 4.6.9 to 4.6.10 (#157)\n\nBumps [clap](https://github.com/clap-rs/clap) from 4.6.9 to 4.6.10.\n- [Release notes](https://github.com/clap-rs/clap/releases)\n- [Changelog](https://github.com/clap-rs/clap/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/clap-rs/clap/compare/clap_complete-v4.6.9...clap_complete-v4.6.10)\n\n---\nupdated-dependencies:\n- dependency-name: clap\n  dependency-version: 4.6.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T14:16:02+08:00",
          "tree_id": "de85462a9ca150efb963492814f91451d2d0e340",
          "url": "https://github.com/hydai/lineguard/commit/0d45860b40997f58e20aa845c2c3827792ba8528"
        },
        "date": 1796105858238,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.002118671185176024,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.006099691662600898,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.06167760887,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.06573025445720931,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07956491807714286,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ddfb6e0cbf99ab06fc5a10724d365a3ebe2ad580",
          "message": "chore: prepare release 0.2.3 (#158)\n\nCo-authored-by: GitHub Actions <[email protected]>",
          "timestamp": "2026-12-01T15:01:16+08:00",
          "tree_id": "f93c9fb7c8aee8c6ea4dc13c8ee12fa84c40f7d2",
          "url": "https://github.com/hydai/lineguard/commit/ddfb6e0cbf99ab06fc5a10724d365a3ebe2ad580"
        },
        "date": 1796108551313,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0016168833221138217,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0037982434306030877,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.03505531787333335,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.0361168716017284,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.0455221551367742,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1b305a93347397c2ca5cc82896ad974076877e1",
          "message": "chore(deps): bump serde_json from 1.0.154 to 1.0.157 (#159)\n\nBumps [serde_json](https://github.com/serde-rs/json) from 1.0.154 to 1.0.157.\n- [Release notes](https://github.com/serde-rs/json/releases)\n- [Commits](https://github.com/serde-rs/json/compare/v1.0.154...v1.0.157)\n\n---\nupdated-dependencies:\n- dependency-name: serde_json\n  dependency-version: 1.0.157\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T22:33:25+08:00",
          "tree_id": "8ed4b0ef86a1a9a8680a50a40216e9b16726e7b3",
          "url": "https://github.com/hydai/lineguard/commit/c1b305a93347397c2ca5cc82896ad974076877e1"
        },
        "date": 1797258868078,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0016652975997769515,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.00380453866869565,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.03484950067481482,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.03659409532511628,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.04586061734571429,
            "unit": "seconds"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f8ebd9498c3880eb2c1d723a15ae5cbf2b16cc4",
          "message": "chore(deps): bump serde from 1.0.229 to 1.0.230 (#160)\n\nBumps [serde](https://github.com/serde-rs/serde) from 1.0.229 to 1.0.230.\n- [Release notes](https://github.com/serde-rs/serde/releases)\n- [Commits](https://github.com/serde-rs/serde/compare/v1.0.229...v1.0.230)\n\n---\nupdated-dependencies:\n- dependency-name: serde\n  dependency-version: 1.0.230\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T23:00:51+08:00",
          "tree_id": "05234c1f246a371685ffed83feb04c2858dd034b",
          "url": "https://github.com/hydai/lineguard/commit/2f8ebd9498c3880eb2c1d723a15ae5cbf2b16cc4"
        },
        "date": 1797260536360,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Small files (100x1KB)",
            "value": 0.0019773137005263167,
            "unit": "seconds"
          },
          {
            "name": "Medium files (100x100KB)",
            "value": 0.0057069994001307175,
            "unit": "seconds"
          },
          {
            "name": "Large files (10x10MB)",
            "value": 0.054016792362641536,
            "unit": "seconds"
          },
          {
            "name": "Recursive scan",
            "value": 0.054874822121818205,
            "unit": "seconds"
          },
          {
            "name": "Glob pattern",
            "value": 0.07533148104769231,
            "unit": "seconds"
          }
        ]
      }
    ]
  }
}