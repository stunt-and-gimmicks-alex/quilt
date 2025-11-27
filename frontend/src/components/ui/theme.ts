import {
    createSystem,
    defaultConfig,
    defineConfig,
    defineSlotRecipe,
} from "@chakra-ui/react"
import {menuAnatomy} from "@chakra-ui/react/anatomy"

const menuSlotRecipe = defineSlotRecipe({
    slots: menuAnatomy.keys(),
    variants: {
        variant: {
            solid: {
                item: {
                    _hover: {
                        bg: "none",
                        layerStyle: "indicator.start",
                        color: "colors.brand.fg",
                    },
                    _highlighted: {
                        bg: "none",
                        layerStyle: "indicator.start",
                        color: "colors.brand.fg",
                    },
                },
            },
        },
    },
})

const cardSlotRecipe = defineSlotRecipe({
    slots: ["root", "header", "body", "footer"],
    variants: {
        variant: {
            subtle: {
                root: {
                    bg: "brand.bgsubtle",
                },
            },
        },
    },
})

const config = defineConfig({
    globalCss: {
        html: {
            colorPalette: "brand", // Change this to any color palette you prefer
        },
        ":root, body": {
            bg: "brand.bg",
        },
    },
    theme: {
        slotRecipes: {
            menu: menuSlotRecipe,
            card: cardSlotRecipe,
        },
        tokens: {
            colors: {
                brand: {
                    50: {value: "#f5f7fa"},
                    100: {value: "#eaeef4"},
                    200: {value: "#d1dae6"},
                    300: {value: "#a8bad1"},
                    400: {value: "#7996b7"},
                    500: {value: "#58789f"},
                    600: {value: "#456084"},
                    700: {value: "#394d6b"},
                    800: {value: "#32435a"},
                    900: {value: "#1b2836"},
                    950: {value: "#070a0e"},
                },
                quiltGreen: {
                    50: {value: "#f1fcf9"},
                    100: {value: "#cef9ee"},
                    200: {value: "#64e4ca"},
                    300: {value: "#63e5c8"},
                    400: {value: "#34cdb2"},
                    500: {value: "#1cb9a0"},
                    600: {value: "#138e7d"},
                    700: {value: "#137265"},
                    800: {value: "#145b52"},
                    900: {value: "#154c45"},
                    950: {value: "#062d2a"},
                },
                quiltGray: {
                    50: {value: "#f1f5f9"},
                    100: {value: "#e9eff5"},
                    200: {value: "#cedde9"},
                    300: {value: "#a3c0d6"},
                    400: {value: "#729fbe"},
                    500: {value: "#5083a7"},
                    600: {value: "#3d698c"},
                    700: {value: "#325572"},
                    800: {value: "#2d495f"},
                    900: {value: "#293e51"},
                    950: {value: "#1b2836"},
                },
                quiltCharts: {
                    brand: {value: "#138e7d"},
                    red: {value: "#FF4069"},
                    orange: {value: "#FF9F40"},
                    yellow: {value: "#FFC234"},
                    green: {value: "#22CFCF"},
                    blue: {value: "#059BFF"},
                }
            },
        },
        semanticTokens: {
            colors: {
                brand: {
                    solid: {
                        value: {
                            base: "{colors.quiltGreen.500}",
                            _dark: "{colors.quiltGreen.500}",
                        },
                    },
                    gradientstart: {
                        value: {
                            base: "{colors.quiltGreen.400}",
                            _dark: "{colors.quiltGreen.200}",
                        },
                    },
                    gradientend: {
                        value: {
                            base: "{colors.quiltGreen.600}",
                            _dark: "{colors.quiltGreen.500}",
                        },
                    },
                    contrast: {
                        value: {
                            base: "{white}",
                            _dark: "{white}",
                        },
                    },
                    fg: {
                        value: {
                            base: "{colors.quiltGray.950/80}",
                            _dark: "{colors.brand.50/80}",
                        },
                    },
                    fgBright: {
                        value: {
                            base: "{colors.quiltGray.900}",
                            _dark: "{colors.brand.100}",
                        },
                    },
                    fgmuted: {
                        value: {
                            base: "{colors.quiltGray.600}",
                            _dark: "{colors.brand.400}",
                        },
                    },
                    fgsubtle: {
                        value: {
                            base: "{colors.quiltGray.500}",
                            _dark: "{colors.brand.500}",
                        },
                    },
                    fginverted: {
                        value: {
                            base: "{colors.quiltGray.50}",
                            _dark: "{colors.quiltGray.950}",
                        },
                    },
                    fgerror: {
                        value: {
                            base: "#a41f10",
                            _dark: "#ffa89e",
                        },
                    },
                    fgwarning: {
                        value: {
                            base: "#ad4b21",
                            _dark: "#edbb84",
                        },
                    },
                    fgsuccess: {
                        value: {
                            base: "#0f5833",
                            _dark: "#d9ffea",
                        },
                    },
                    fginfo: {
                        value: {
                            base: "#184f90",
                            _dark: "#d9f2ff",
                        },
                    },

                    subtle: {
                        value: {
                            base: "{colors.quiltGreen.100}",
                            _dark: "{colors.quiltGreen.900}",
                        },
                    },
                    muted: {
                        value: {
                            base: "{colors.quiltGreen.200}",
                            _dark: "{colors.quiltGreen.800}",
                        },
                    },
                    emphasized: {
                        value: {
                            base: "{colors.quiltGreen.300}",
                            _dark: "{colors.quiltGreen.700}",
                        },
                    },
                    focusRing: {
                        value: {
                            base: "{colors.quiltGreen.400}",
                            _dark: "{colors.quiltGreen.600}",
                        },
                    },
                    border: {
                        value: {
                            base: "{colors.quiltGreen.500}",
                            _dark: "{colors.quiltGreen.400}",
                        },
                    },
                    bg: {
                        value: {
                            base: "{white}",
                            _dark: "{colors.brand.950}",
                        },
                    },
                    bgsubtle: {
                        value: {
                            base: "{colors.brand.950/5}",
                            _dark: "{colors.brand.500/5}",
                        },
                    },
                    bgmuted: {
                        value: {
                            base: "{colors.brand.950/10}",
                            _dark: "{colors.brand.500/10}",
                        },
                    },
                    bgemphasized: {
                        value: {
                            base: "{colors.quiltGray.300}",
                            _dark: "{colors.brand.600}",
                        },
                    },
                    bgoverlay: {
                        value: {
                            base: "{white/75}",
                            _dark: "{black/50}",
                        },
                    },
                    bginverted: {
                        value: {
                            base: "{colors.brand.900}",
                            _dark: "{white}",
                        },
                    },
                    bgpanel: {
                        value: {
                            base: "{colors.brand.800/25}",
                            _dark: "{colors.brand.500/10}",
                        },
                    },
                    bgerror: {
                        value: {
                            base: "#ffcbc5",
                            _dark: "#4a0c05",
                        },
                    },
                    bgwarning: {
                        value: {
                            base: "#edd49a",
                            _dark: "#6a311d",
                        },
                    },
                   bgsuccess: {
                        value: {
                            base: "#b6fcd5",
                            _dark: "#02311a",
                        },
                    },
                    bginfo: {
                        value: {
                            base: "#c2dbf5",
                            _dark: "#0f2542",
                        },
                    },
                },

            },
        },
    },
})

export const system = createSystem(defaultConfig, config)
