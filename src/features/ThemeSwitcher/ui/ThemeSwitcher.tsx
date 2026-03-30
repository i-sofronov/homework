import {useTheme} from "../../../shared/lib/theme/useTheme.ts";
import {Button} from "../../../shared/ui/Button/Button.tsx";

export const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <Button onClick={toggleTheme} size={'sm'}>
            Переключить тему на {theme === 'light' ? 'темную' : 'светлую'}
        </Button>
    )
}