import React, { Component } from 'react';

interface AppState {
    theme: 'light' | 'dark';
    language: 'english' | 'vietnamese';
}

class ThemeSelector extends Component<object, AppState> {
    state: AppState = {
        theme: 'light',
        language: 'english',
    };

    render() {
        const { theme, language } = this.state;


        const appClass = theme === 'light' ? 'bg-white text-black' : 'bg-black text-white';

        const backgroundText = theme === 'light' ? 'Nền: Sáng' : 'Nền: Tối';
        const languageText = `Ngôn ngữ: ${language === 'english' ? 'Tiếng Anh' : 'Tiếng Việt'}`;

        return (
            <div className={`min-h-screen p-4 ${appClass} border border-gray-300`}>
                <div className="max-w-md p-4">
                    <p>{backgroundText}</p>
                    <p>{languageText}</p>
                </div>
                {theme === 'dark' && language === 'vietnamese' && (
                    <div className="mt-4 max-w-md p-4 bg-black text-white border border-gray-300">
                        <p>Nền: Tối</p>
                        <p>Ngôn ngữ: Tiếng Việt</p>
                    </div>
                )}
            </div>
        );
    }
}
export default ThemeSelector;