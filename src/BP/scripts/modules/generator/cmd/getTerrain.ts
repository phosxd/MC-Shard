import {CommandPermissionLevel} from '@minecraft/server';
import {ShardCommand, ShardCommandContext} from '../../../Shard/command';
import {Module, GetTerrain} from '../module';


function Callback(_context:ShardCommandContext, args:Array<any>) {
    const id = args[0] as string;
    // Get & print terrain as formatted string.
    const terrain_str:string = JSON.stringify(GetTerrain(id), null, 3);
    console.warn(terrain_str)
    return {message:terrain_str, status:0};
};


// Initialize Command.
export const MAIN = new ShardCommand(
    {
        id: 'getterrain',
        brief: 'shard.border.cmd.listBorders.brief',
        permissionLevel: CommandPermissionLevel.GameDirectors,
        mandatoryParameters: [
            {name:'id', type:CustomCommandParamType.String},
        ],
    },
    {callback: Callback},
);
