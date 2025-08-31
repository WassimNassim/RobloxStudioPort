export interface LuaContext {
  game: any;
  workspace: any;
  Players: any;
  Instance: any;
  Vector3: any;
  BrickColor: any;
  print: (message: string) => void;
}

export class LuaInterpreter {
  private context: LuaContext;
  private variables: Map<string, any>;

  constructor() {
    this.variables = new Map();
    this.context = this.createDefaultContext();
  }

  private createDefaultContext(): LuaContext {
    return {
      game: {
        GetService: (serviceName: string) => {
          switch (serviceName) {
            case 'Players':
              return {
                LocalPlayer: { Name: 'Player' },
                GetPlayers: () => [],
              };
            case 'Workspace':
              return {
                GetChildren: () => [],
              };
            default:
              return {};
          }
        },
      },
      workspace: {
        GetChildren: () => [],
      },
      Players: {
        LocalPlayer: { Name: 'Player' },
        GetPlayers: () => [],
      },
      Instance: {
        new: (className: string) => {
          return {
            Position: { x: 0, y: 0, z: 0 },
            Size: { x: 1, y: 1, z: 1 },
            BrickColor: { new: (color: string) => ({ Name: color }) },
            Parent: null,
          };
        },
      },
      Vector3: {
        new: (x: number, y: number, z: number) => ({ x, y, z }),
      },
      BrickColor: {
        new: (color: string) => ({ Name: color }),
      },
      print: (message: string) => {
        console.log(`[Lua] ${message}`);
      },
    };
  }

  public execute(code: string): { success: boolean; output: string[]; error?: string } {
    const output: string[] = [];
    const originalPrint = this.context.print;
    
    // Override print function to capture output
    this.context.print = (message: string) => {
      output.push(message);
      originalPrint(message);
    };

    try {
      // Simple Lua-like syntax parsing and execution
      const lines = code.split('\n');
      
      for (const line of lines) {
        const trimmedLine = line.trim();
        
        if (trimmedLine.startsWith('--') || trimmedLine === '') {
          continue; // Skip comments and empty lines
        }

        if (trimmedLine.includes('print(')) {
          const match = trimmedLine.match(/print\(['"]([^'"]+)['"]\)/);
          if (match) {
            this.context.print(match[1]);
          }
        }

        if (trimmedLine.includes('local part = Instance.new("Part")')) {
          const part = this.context.Instance.new('Part');
          this.variables.set('part', part);
        }

        if (trimmedLine.includes('part.Position = Vector3.new(')) {
          const match = trimmedLine.match(/Vector3\.new\(([^)]+)\)/);
          if (match && this.variables.has('part')) {
            const coords = match[1].split(',').map(s => parseFloat(s.trim()));
            const part = this.variables.get('part');
            part.Position = this.context.Vector3.new(coords[0], coords[1], coords[2]);
          }
        }

        if (trimmedLine.includes('part.Size = Vector3.new(')) {
          const match = trimmedLine.match(/Vector3\.new\(([^)]+)\)/);
          if (match && this.variables.has('part')) {
            const coords = match[1].split(',').map(s => parseFloat(s.trim()));
            const part = this.variables.get('part');
            part.Size = this.context.Vector3.new(coords[0], coords[1], coords[2]);
          }
        }

        if (trimmedLine.includes('part.BrickColor = BrickColor.new(')) {
          const match = trimmedLine.match(/BrickColor\.new\(['"]([^'"]+)['"]\)/);
          if (match && this.variables.has('part')) {
            const color = match[1];
            const part = this.variables.get('part');
            part.BrickColor = this.context.BrickColor.new(color);
          }
        }

        if (trimmedLine.includes('part.Parent = workspace')) {
          if (this.variables.has('part')) {
            const part = this.variables.get('part');
            part.Parent = this.context.workspace;
          }
        }
      }

      return { success: true, output };
    } catch (error) {
      return { 
        success: false, 
        output, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    } finally {
      // Restore original print function
      this.context.print = originalPrint;
    }
  }

  public getVariables(): Map<string, any> {
    return new Map(this.variables);
  }

  public clearVariables(): void {
    this.variables.clear();
  }
}
