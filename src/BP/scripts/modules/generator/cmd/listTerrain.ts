import {CommandPermissionLevel} from '@minecraft/server';
import {ShardCommand, ShardCommandContext} from '../../../Shard/command';
import {Module, terrainPresets} from '../module';


function Callback(_context:ShardCommandContext, args:Array<any>) {
    const terrainKeys:Array<string> = Object.keys(terrainPresets) + Object.keys(Module.getProperty('terrain'));
    if (terrainKeys.length == 0) {return {message:{translate:'shard.border.cmd.listBorders.none'}, status:1}};

    let list:string = '';
    terrainKeys.forEach(key => {
        list += '\n§r- §5ID: §7'+key;
    });

    return {message:{translate:'shard.border.cmd.listBorders.success', with:[list]}, status:0};
};


// Initialize Command.
export const MAIN = new ShardCommand(
    {
        id: 'listterrain',
        brief: 'shard.border.cmd.listBorders.brief',
        permissionLevel: CommandPermissionLevel.GameDirectors,
    },
    {callback: Callback},
);
