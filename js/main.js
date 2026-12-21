import { Character }    from './character.js';
import { Scene }        from './scene.js';
import { Wardrobe }     from './wardrobe.js';
import { SceneEditor }  from './scene-editor.js';

Scene.init('scene-container');
Character.init('character-display');
Wardrobe.init('wardrobe-panel');
SceneEditor.init();
